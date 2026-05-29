# Agri Cart Security Specification (Payload-First Test-Driven Design)

## 1. Data Invariants
1. **User Identity Invariant**: A user's profile (`role`) can only be modified by administrators. Users are strictly blocked from self-promoting to `admin` or `farmer` roles.
2. **Product Ownership Invariant**: Only the farmer who owns a product can edit or delete it. Newly created products must default to `approved: false` (to prevent immediate spam) until approved by an Admin.
3. **Order Access Invariant**: Orders can only be read by the Customer who placed them or the Farmer supplying the products in the order.
4. **Order State Invariant**: Only the Farmer associated with an order (or an Admin) can update the `orderStatus` field. The customer cannot modify `orderStatus` after placement. Once an order is marked `completed` or `cancelled` (terminal states), it cannot be updated further.
5. **No Orphaned Records / Value Poisoning**: All numeric values like product `price` and `stock`, and order `totalAmount` must be strictly positive. IDs must be validated string types to prevent denial-of-wallet payload attacks.

---

## 2. The "Dirty Dozen" Payloads (Attacks on Identity, Integrity, & State)

### Threat 1: Privilege Escalation
* **Payload #1**: A user tries to create or update their own user profile document with `"role": "admin"`.
* **Payload #2**: A user tries to change their existing profile `role` from `"customer"` to `"farmer"` without going through admin review.

### Threat 2: Product Spam & Theft
* **Payload #3**: A farmer tries to create a product and set `"approved": true` in the initial payload bypass.
* **Payload #4**: Farmer A tries to update or delete a product belonging to Farmer B.
* **Payload #5**: A farmer lists a product with a negative price (`"price": -100`) or string value for stock (`"stock": "many"`).
* **Payload #6**: A malicious user tries to write a product with an excessively large ID string (> 128 characters) or junk formatting characters to exhaust database capacity and cause denial-of-wallet.

### Threat 3: Order Hijacking & Infiltration
* **Payload #7**: Customer A tries to read/fetch Order B which belongs to Customer C (Data Leak. Operation denied).
* **Payload #8**: Customer A tries to write an order with `"customerId": "Customer_C"` to charge or trace it to someone else.
* **Payload #9**: Customer A tries to update the `orderStatus` of an active order from `"pending"` to `"completed"` to spoof fake order fulfillment.
* **Payload #10**: Customer A tries to modify an order that has already reached the terminal state of `"completed"` or `"cancelled"`.
* **Payload #11**: A user sends an order listing with zero products (`"products": []`) or negative total amount (`"totalAmount": -50.25`).
* **Payload #12**: A user tries to execute a blanket `collection` list query on `orders` without specifying their owned `customerId` or `farmerId` in the query filters (Query Scraping. Denied).

---

## 3. Test Verification Rules
Every threat payload above must return a flat `PERMISSION_DENIED` rejection at the firestore rules level. The rules we write will incorporate checking logic for:
* Authentication check (`request.auth != null`)
* Email verification (`request.auth.token.email_verified == true`)
* Input schema validation (type checks, size limits, format checks)
* Relationship checks (identity of the authenticated writer)
* Key difference affected-keys restrictions (`affectedKeys().hasOnly()`)
