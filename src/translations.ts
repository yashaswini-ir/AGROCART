export type Language = 'en' | 'hi' | 'kn';

export const translations = {
  en: {
    nav: {
      home: "Home",
      browse: "Browse",
      dashboard: "My Dashboard",
      admin: "Admin Console",
      login: "Sign In",
      register: "Create Account",
      logout: "Sign Out",
      cart: "Cart"
    },
    hero: {
      title: "Fresh Harvest, Direct From Farmers",
      subtitle: "Empowering rural farmers with fair pricing and immediate UPI payments. Scan, pay, and eat fresh.",
      cta_browse: "Explore Fresh Produce",
      cta_sell: "Start Selling"
    },
    products: {
      search_placeholder: "Search fresh vegetables, fruits, grains...",
      filter_all: "All Categories",
      veg: "Vegetables",
      fruit: "Fruits",
      grain: "Grains & Pulses",
      dairy: "Dairy & Others",
      add_to_cart: "Add to Cart",
      out_of_stock: "Out of Stock",
      price_per_kg: "₹{price} per kg",
      farmer: "Farmer: {name}",
      location: "Location: {loc}",
      status_pending: "Pending Approval",
      status_approved: "Approved",
      no_products: "No products found. Be the first to add something!"
    },
    cart: {
      title: "Your Shopping Cart",
      empty: "Your cart is empty. Explore the marketplace to find fresh ingredients!",
      total: "Subtotal",
      items: "{count} items",
      checkout_btn: "Proceed to Checkout",
      payment_qr_info: "UPI Instant QR Payment",
      payment_cod_info: "Cash on Delivery",
      address_placeholder: "Enter full delivery address (House No, Street, Village/City, PIN)",
      upi_desc: "We will generate a dynamic UPI QR Code containing the total amount. Pay using PhonePe, GPay, Paytm, or BHIM.",
      btn_place_order: "Confirm & Generate Payment QR",
      btn_place_cod: "Confirm Cash on Delivery Order"
    },
    payment: {
      scan_title: "Scan & Direct Pay Farmer",
      upi_id_label: "Farmer UPI Address:",
      total_pay: "Total Amount to Pay:",
      instructions: "Open any UPI app (GPay, PhonePe, Paytm, BHIM) on your mobile, scan this QR code, and click pay. After you submit the payment, enter your Transaction Ref ID below to complete your order.",
      tx_ref_label: "Enter 12-digit UPI Transaction ID (or double tap demo code):",
      tx_placeholder: "12-digit transaction ID",
      btn_verify: "Complete Purchase",
      btn_cancel: "Cancel Payment",
      success_title: "Order Placed Successfully!",
      success_desc: "Your payment of ₹{amount} has been securely logged. The farmer has been notified and is preparing your harvest.",
      fail_title: "Payment / Verification Cancelled",
      fail_desc: "Your order checkout has been aborted. Feel free to try again or choose another payment method."
    },
    dashboard: {
      welcome: "Welcome back, {name}",
      role_farmer: "Farmer Profile",
      role_customer: "Customer Dashboard",
      add_product: "Add New Product",
      edit_product: "Edit Product",
      product_name: "Product Name",
      category: "Category",
      price: "Price (₹ per kg)",
      stock: "Stock Quantity (kg)",
      description: "Brief Description",
      images: "Product Image URL",
      btn_save: "Save Product",
      btn_delete: "Delete",
      farm_settings: "Farm Set-up & Payment Info",
      farm_location: "Farm Village/Location",
      upi_id: "Your UPI ID (for QR codes)",
      btn_save_farm: "Update Farm Profile",
      my_listings: "My Product Listings",
      orders_received: "Orders Received (Fulfillment)",
      customer_orders: "My Past Orders",
      order_id: "Order ID",
      customer: "Customer Name",
      status: "Status",
      address: "Address",
      products_ordered: "Products",
      payment: "Payment Method",
      status_pending: "Pending",
      status_processing: "Processing",
      status_completed: "Completed",
      status_cancelled: "Cancelled",
      btn_ship: "Mark as Processing",
      btn_complete: "Mark as Completed",
      btn_cancel: "Cancel Order",
      no_orders: "No orders placed yet.",
      stats: {
        total_sales: "Total Revenue",
        active_listings: "Active Listings",
        pending_orders: "Fulfillments Pending"
      }
    },
    auth: {
      sign_in_title: "Sign in to Agri Cart",
      sign_up_title: "Create Agri Cart Account",
      email: "Email Address",
      password: "Password",
      name: "Full Name or Farm Name",
      role: "Select Your Access Role",
      role_customer: "Customer (Buy Fresh Foods)",
      role_farmer: "Farmer (Sell My Harvest)",
      btn_login: "Login To Account",
      btn_register: "Register Now",
      switch_register: "New to Agri Cart? Sign up here",
      switch_login: "Already have an account? Sign in here",
      google_btn: "Continue with Google",
      forgot_password: "Forgot Password?",
      reset_title: "Reset Password",
      reset_cta: "Send Reset Link",
      success_reset: "If an account exists, a password reset email has been sent!"
    },
    admin: {
      title: "Admin Control Panel",
      subtitle: "Monitoring system status, farmer setups, and product approvals.",
      stats_users: "Total Registered Users",
      stats_farmers: "Total Active Farmers",
      stats_products: "Listed Products",
      stats_orders: "Marketplace Orders Completed",
      manage_products: "Product Approval Queue",
      manage_users: "User Directory & Roles",
      btn_approve: "Approve Product",
      btn_reject: "Decline / Delete",
      no_pending_products: "No products currently pending approval.",
      column_user: "User",
      column_role: "Current Role",
      column_actions: "Actions",
      btn_make_admin: "Make Admin",
      btn_make_farmer: "Make Farmer"
    }
  },
  hi: {
    nav: {
      home: "मुख्य पृष्ठ",
      browse: "उत्पाद देखें",
      dashboard: "मेरा डैशबोर्ड",
      admin: "एडमिन कंसोल",
      login: "लॉग इन",
      register: "खाता बनाएं",
      logout: "लॉग आउट",
      cart: "कार्ट"
    },
    hero: {
      title: "ताजा फसल, सीधे किसानों से",
      subtitle: "उचित मूल्य निर्धारण और त्वरित यूपीआई भुगतानों के साथ ग्रामीण किसानों को सशक्त बनाना। स्कैन करें, भुगतान करें और ताजा खाएं।",
      cta_browse: "ताजा उपज देखें",
      cta_sell: "बेचना शुरू करें"
    },
    products: {
      search_placeholder: "ताजी सब्जियां, फल, अनाज खोजें...",
      filter_all: "सभी श्रेणियां",
      veg: "सब्जियां",
      fruit: "फल",
      grain: "अनाज और दालें",
      dairy: "डेयरी और अन्य",
      add_to_cart: "कार्ट में जोड़ें",
      out_of_stock: "स्टॉक में नहीं",
      price_per_kg: "₹{price} प्रति किलो",
      farmer: "किसान: {name}",
      location: "स्थान: {loc}",
      status_pending: "अनुमोदन लंबित",
      status_approved: "अनुमोदित",
      no_products: "कोई उत्पाद नहीं मिला। कुछ नया जोड़ने वाले पहले व्यक्ति बनें!"
    },
    cart: {
      title: "आपकी कार्ट शृंखला",
      empty: "आपकी कार्ट खाली है। ताजी सामग्री खोजने के लिए बाज़ार का अन्वेषण करें!",
      total: "उप-योग",
      items: "{count} वस्तुएं",
      checkout_btn: "चेकआउट के लिए आगे बढ़ें",
      payment_qr_info: "UPI त्वरित QR भुगतान",
      payment_cod_info: "कैश ऑन डिलीवरी (COD)",
      address_placeholder: "पूरा वितरण पता दर्ज करें (मकान नंबर, सड़क, गांव/शहर, पिनकोड)",
      upi_desc: "हम कुल राशि का एक डायनेमिक UPI QR कोड जनरेट करेंगे। PhonePe, GPay, Paytm, या BHIM का उपयोग करके भुगतान करें।",
      btn_place_order: "पुष्टि करें और भुगतान QR जनरेट करें",
      btn_place_cod: "कैश ऑन डिलीवरी ऑर्डर की पुष्टि करें"
    },
    payment: {
      scan_title: "स्कैन करें और किसान को सीधे भुगतान करें",
      upi_id_label: "किसान UPI पता:",
      total_pay: "भुगतान की जाने वाली कुल राशि:",
      instructions: "अपने मोबाइल पर कोई भी UPI ऐप (GPay, PhonePe, Paytm, BHIM) खोलें, इस QR कोड को स्कैन करें और भुगतान करें। भुगतान करने के बाद, अपना ऑर्डर पूरा करने के लिए नीचे 12 अंकों का ट्रांजेक्शन आईडी दर्ज करें।",
      tx_ref_label: "12-अंकों की UPI ट्रांजेक्शन आईडी दर्ज करें (या डेमो कोड पर डबल टैप करें):",
      tx_placeholder: "12 अंकों की ट्रांजेक्शन आईडी",
      btn_verify: "खरीदारी पूरी करें",
      btn_cancel: "भुगतान रद्द करें",
      success_title: "ऑर्डर सफलतापूर्वक दर्ज किया गया!",
      success_desc: "आपका ₹{amount} का भुगतान सुरक्षित रूप से लॉग किया गया है। किसान को सूचित कर दिया गया है और वह आपकी उपज तैयार कर रहे हैं।",
      fail_title: "भुगतान / सत्यापन रद्द किया गया",
      fail_desc: "आपका ऑर्डर चेकआउट रद्द कर दिया गया है। पुनः प्रयास करें या अन्य भुगतान विकल्प चुनें।"
    },
    dashboard: {
      welcome: "स्वागत है, {name}",
      role_farmer: "किसान प्रोफाइल",
      role_customer: "ग्राहक डैशबोर्ड",
      add_product: "नया उत्पाद जोड़ें",
      edit_product: "उत्पाद संपादित करें",
      product_name: "उत्पाद का नाम",
      category: "श्रेणी",
      price: "मूल्य (₹ प्रति किलो)",
      stock: "स्टॉक मात्रा (किलो)",
      description: "संक्षिप्त विवरण",
      images: "उत्पाद छवि URL",
      btn_save: "उत्पाद सहेजें",
      btn_delete: "हटाएं",
      farm_settings: "कृषि सेटअप और भुगतान जानकारी",
      farm_location: "खेत का गांव/स्थान",
      upi_id: "आपका UPI ID (QR भुगतान हेतु)",
      btn_save_farm: "किसान प्रोफाइल अपडेट करें",
      my_listings: "मेरी उत्पाद सूची",
      orders_received: "प्राप्त आदेश (पूर्ति)",
      customer_orders: "मेरे पिछले आदेश",
      order_id: "ऑर्डर आईडी",
      customer: "ग्राहक का नाम",
      status: "स्थिति",
      address: "पता",
      products_ordered: "उत्पाद सूची",
      payment: "भुगतान का प्रकार",
      status_pending: "लंबित",
      status_processing: "प्रसंस्करण में",
      status_completed: "पूरा हुआ",
      status_cancelled: "रद्द",
      btn_ship: "प्रसंस्करण में बदलें",
      btn_complete: "पूरा चिह्नित करें",
      btn_cancel: "ऑर्डर रद्द करें",
      no_orders: "अभी तक कोई ऑर्डर नहीं मिला।",
      stats: {
        total_sales: "कुल आय",
        active_listings: "सक्रिय उत्पाद",
        pending_orders: "लंबित आर्डर"
      }
    },
    auth: {
      sign_in_title: "एग्री कार्ट में लॉग इन करें",
      sign_up_title: "एग्री कार्ट खाता बनाएं",
      email: "ईमेल पता",
      password: "पासवर्ड",
      name: "पूरा नाम या फार्म का नाम",
      role: "अपनी पहुंच भूमिका चुनें",
      role_customer: "ग्राहक (ताजा भोजन खरीदें)",
      role_farmer: "किसान (ताजा उपज बेचें)",
      btn_login: "लॉग इन करें",
      btn_register: "खाता बनाएं",
      switch_register: "एग्री कार्ट में नए हैं? यहां साइन अप करें",
      switch_login: "पहले से खाता है? यहां लॉग इन करें",
      google_btn: "Google के साथ जारी रखें",
      forgot_password: "पासवर्ड भूल गए?",
      reset_title: "पासवर्ड रीसेट करें",
      reset_cta: "रीसेट लिंक भेजें",
      success_reset: "यदि खाता मौजूद है, तो पासवर्ड रीसेट ईमेल भेजा दिया गया है!"
    },
    admin: {
      title: "एडमिन नियंत्रण कक्ष",
      subtitle: "सिस्टम की स्थिति, किसान सेटअप और उत्पाद अनुमोदन की निगरानी करना।",
      stats_users: "कुल पंजीकृत उपयोगकर्ता",
      stats_farmers: "कुल सक्रिय किसान",
      stats_products: "सूचीबद्ध उत्पाद",
      stats_orders: "पूर्ण किए गए ऑर्डर",
      manage_products: "उत्पाद अनुमोदन कतार",
      manage_users: "उपयोगकर्ता निर्देशिका और भूमिकाएं",
      btn_approve: "उत्पाद स्वीकृत करें",
      btn_reject: "अस्वीकार / हटाएं",
      no_pending_products: "वर्तमान में कोई भी उत्पाद अनुमोदन के लिए अवशेष नहीं है।",
      column_user: "उपयोगकर्ता",
      column_role: "वर्तमान भूमिका",
      column_actions: "क्रियाएं",
      btn_make_admin: "एडमिन बनाएं",
      btn_make_farmer: "किसान बनाएं"
    }
  },
  kn: {
    nav: {
      home: "ಮುಖಪುಟ",
      browse: "ಉತ್ಪನ್ನಗಳು",
      dashboard: "ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      admin: "ನಿರ್ವಾಹಕ ಕನ್ಸೋಲ್",
      login: "ಲಾಗಿನ್",
      register: "ಖಾತೆ ತೆರೆಯಿರಿ",
      logout: "ಲಾಗ್ ಔಟ್",
      cart: "ಕಾರ್ಟ್"
    },
    hero: {
      title: "ತಾಜಾ ಬೆಳೆ, ನೇರವಾಗಿ ರೈತರಿಂದ",
      subtitle: "ನ್ಯಾಯಯುತ ಬೆಲೆ ನಿಗದಿ ಮತ್ತು ತ್ವರಿತ UPI ಪಾವತಿಗಳೊಂದಿಗೆ ಗ್ರಾಮೀಣ ರೈತರ ಸಬಲೀಕರಣ. ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಪಾವತಿಸಿ ಮತ್ತು ತಾಜಾ ಆಹಾರ ಸೇವಿಸಿ.",
      cta_browse: "ತಾಜಾ ಉತ್ಪನ್ನಗಳು",
      cta_sell: "ಮಾರಾಟ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿ"
    },
    products: {
      search_placeholder: "ತಾಜಾ ತರಕಾರಿಗಳು, ಹಣ್ಣುಗಳು, ಧಾನ್ಯಗಳನ್ನು ಹುಡುಕಿ...",
      filter_all: "ಎಲ್ಲಾ ವರ್ಗಗಳು",
      veg: "ತರಕಾರಿಗಳು",
      fruit: "ಹಣ್ಣುಗಳು",
      grain: "ಧಾನ್ಯಗಳು & ಬೇಳೆಕಾಳುಗಳು",
      dairy: "ಡೈರಿ ಮತ್ತು ಇತರ",
      add_to_cart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
      out_of_stock: "ಖಾಲಿಯಾಗಿದೆ",
      price_per_kg: "₹{price} ಪ್ರತಿ ಕೆ ಜಿಗೆ",
      farmer: "ರೈತರು: {name}",
      location: "ಸ್ಥಳ: {loc}",
      status_pending: "ಅನುಮೋದನೆ ಬಾಕಿ ಇದೆ",
      status_approved: "ಅನುಮೋದಿಸಲಾಗಿದೆ",
      no_products: "ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ನೀವೇ ಮೊದಲನೆಯದನ್ನು ಸೇರಿಸಿ!"
    },
    cart: {
      title: "ನಿಮ್ಮ ಶಾಪಿಂಗ್ ಕಾರ್ಟ್",
      empty: "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ! ತಾಜಾ ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಲು ಮಾರುಕಟ್ಟೆಯನ್ನು ಅನ್ವೇಷಿಸಿ.",
      total: "ಒಟ್ಟು ಮೊತ್ತ",
      items: "{count} ಉತ್ಪನ್ನಗಳು",
      checkout_btn: "ಚೆಕ್‌ಔಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      payment_qr_info: "UPI ತ್ವರಿತ QR ಪಾವತಿ",
      payment_cod_info: "ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ (COD)",
      address_placeholder: "ಪೂರ್ಣ ವಿತರಣಾ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ (ಮನೆ ಸಂಖ್ಯೆ, ಬೀದಿ, ಗ್ರಾಮ/ನಗರ, ಪಿನ್‌ಕೋಡ್)",
      upi_desc: "ನಾವು ಒಟ್ಟು ಮೊತ್ತದ ಡೈನಾಮಿಕ್ UPI QR ಕೋಡ್ ಅನ್ನು ರಚಿಸುತ್ತೇವೆ. PhonePe, GPay, Paytm ಅಥವಾ BHIM ಬಳಸಿ ಪಾವತಿಸಿ.",
      btn_place_order: "ದೃಢೀಕರಿಸಿ & ಪಾವತಿ QR ರಚಿಸಿ",
      btn_place_cod: "ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ"
    },
    payment: {
      scan_title: "ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು ರೈತರಿಗೆ ನೇರವಾಗಿ ಪಾವತಿಸಿ",
      upi_id_label: "ರೈತರ UPI ವಿಳಾಸ:",
      total_pay: "ಪಾವತಿಸಬೇಕಾದ ಒಟ್ಟು ಮೊತ್ತ:",
      instructions: "ನಿಮ್ಮ ಮೊಬೈಲ್‌ನಲ್ಲಿ ಯಾವುದೇ UPI ಆಪ್ (GPay, PhonePe, Paytm, BHIM) ತೆರೆಯಿರಿ, ಈ QR ಕೋಡ್ ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು ಪಾವತಿಸಿ. ಪಾವತಿ ಮಾಡಿದ ನಂತರ, ನಿಮ್ಮ ಆರ್ಡರ್ ಪೂರ್ಣಗೊಳಿಸಲು ಕೆಳಗೆ 12 ಅಂಕಿಗಳ ವಹಿವಾಟು ಐಡಿ (Transaction ID) ಅನ್ನು ನಮೂದಿಸಿ.",
      tx_ref_label: "12 ಅಂಕಿಗಳ UPI ವಹಿವಾಟು ಐಡಿ ನಮೂದಿಸಿ (ಅಥವಾ ಡೆಮೊ ಕೋಡ್ ಮೇಲೆ ಡಬಲ್ ಟ್ಯಾಪ್ ಮಾಡಿ):",
      tx_placeholder: "12-ಅಂಕಿಗಳ ವಹಿವಾಟು ಐಡಿ",
      btn_verify: "ಖರೀದಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ",
      btn_cancel: "ಪಾವತಿ ರದ್ದುಗೊಳಿಸಿ",
      success_title: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ!",
      success_desc: "ನಿಮ್ಮ ₹{amount} ಪಾವತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ. ರೈತರಿಗೆ ಮಾಹಿತಿ ನೀಡಲಾಗಿದ್ದು, ನಿಮ್ಮ ತಾಜಾ ಬೆಳೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದಾರೆ.",
      fail_title: "ಪಾವತಿ / ಪರಿಶೀಲನೆ ರದ್ದುಗೊಂಡಿದೆ",
      fail_desc: "ನಿಮ್ಮ ಆರ್ಡರ್ ಪರಿಶೀಲನೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಇತರ ಪಾವತಿ ಆಯ್ಕೆಗಳನ್ನು ಆರಿಸಿ."
    },
    dashboard: {
      welcome: "ಸ್ವಾಗತ, {name}",
      role_farmer: "ರೈತರ ಪ್ರೊಫೈಲ್",
      role_customer: "ಗ್ರಾಹಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      add_product: "ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
      edit_product: "ಉತ್ಪನ್ನ ತಿದ್ದುಪಡಿ",
      product_name: "ಉತ್ಪನ್ನದ ಹೆಸರು",
      category: "ವರ್ಗ",
      price: "ಬೆಲೆ (₹ ಪ್ರತಿ ಕೆ ಜಿಗೆ)",
      stock: "ದಾಸ್ತಾನು ಪ್ರಮಾಣ (ಕೆ ಜಿ)",
      description: "ಸಣ್ಣ ವಿವರಣೆ",
      images: "ಉತ್ಪನ್ನ ಚಿತ್ರದ ಲಿಂಕ್ (URL)",
      btn_save: "ಉತ್ಪನ್ನವನ್ನು ಉಳಿಸಿ",
      btn_delete: "ತೆಗೆದುಹಾಕಿ",
      farm_settings: "ಫಾರ್ಮ್ ಸೆಟಪ್ ಮತ್ತು ಪಾವತಿ ಮಾಹಿತಿ",
      farm_location: "ಫಾರ್ಮ್ ಗ್ರಾಮ/ಸ್ಥಳ",
      upi_id: "ನಿಮ್ಮ UPI ID (QR ಪಾವತಿಗಾಗಿ)",
      btn_save_farm: "ರೈತರ ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಿ",
      my_listings: "ನನ್ನ ಉತ್ಪನ್ನಗಳ ಪಟ್ಟಿ",
      orders_received: "ಸ್ವೀಕರಿಸಿದ ಆರ್ಡರ್‌ಗಳು",
      customer_orders: "ನನ್ನ ಹಳೆಯ ಆರ್ಡರ್‌ಗಳು",
      order_id: "ಆರ್ಡರ್ ಐಡಿ",
      customer: "ಗ್ರಾಹಕರ ಹೆಸರು",
      status: "ಸ್ಥಿತಿ",
      address: "ವಿತರಣಾ ವಿಳಾಸ",
      products_ordered: "ಉತ್ಪನ್ನ ಪಟ್ಟಿ",
      payment: "ಪಾವತಿ ವಿಧಾನ",
      status_pending: "ಬಾಕಿ ಇದೆ",
      status_processing: "ಸಂಸ್ಕರಣೆಯಲ್ಲಿದೆ",
      status_completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
      status_cancelled: "ರದ್ದುಗೊಂಡಿದೆ",
      btn_ship: "ಸಂಸ್ಕರಣೆಗೆ ಬದಲಾಯಿಸಿ",
      btn_complete: "ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      btn_cancel: "ಆರ್ಡರ್ ರದ್ದುಗೊಳಿಸಿ",
      no_orders: "ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಬಂದಿಲ್ಲ.",
      stats: {
        total_sales: "ಒಟ್ಟು ಆದಾಯ",
        active_listings: "ಸಕ್ರಿಯ ಉತ್ಪನ್ನಗಳು",
        pending_orders: "ಬಾಕಿ ಇರುವ ಆರ್ಡರ್‌ಗಳು"
      }
    },
    auth: {
      sign_in_title: "ಅಗ್ರಿ ಕಾರ್ಟ್‌ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
      sign_up_title: "ಅಗ್ರಿ ಕಾರ್ಟ್ ಖಾತೆಯನ್ನು ರಚಿಸಿ",
      email: "ಇಮೇಲ್ ವಿಳಾಸ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      name: "ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ಫಾರ್ಮ್ ಹೆಸರು",
      role: "ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      role_customer: "ಗ್ರಾಹಕರು (ತಾಜಾ ಆಹಾರ ಕೊಳ್ಳಲು)",
      role_farmer: "ರೈತರು (ನನ್ನ ಬೆಳೆಯನ್ನು ಮಾರಾಟ ಮಾಡಲು)",
      btn_login: "ಲಾಗಿನ್ ಮಾಡಿ",
      btn_register: "ನೋಂದಣಿ ಮಾಡಿ",
      switch_register: "ಅಗ್ರಿ ಕಾರ್ಟ್‌ಗೆ ಹೊಸಬರೇ? ಇಲ್ಲಿ ಸೈನ್ ಅಪ್ ಮಾಡಿ",
      switch_login: "ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ? ಇಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ",
      google_btn: "Google ನೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ",
      forgot_password: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
      reset_title: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
      reset_cta: "ಲಿಂಕ್ ಕಳುಹಿಸಿ",
      success_reset: "ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಅನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ!"
    },
    admin: {
      title: "ನಿರ್ವಾಹಕರ ನಿಯಂತ್ರಣ ಫಲಕ",
      subtitle: "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ, ರೈತರ ಸೆಟಪ್‌ಗಳು ಮತ್ತು ಉತ್ಪನ್ನಗಳ ಅನುಮೋದನೆಯನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುವುದು.",
      stats_users: "ಒಟ್ಟು ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು",
      stats_farmers: "ಒಟ್ಟು ಸಕ್ರಿಯ ರೈತರು",
      stats_products: "ಪಟ್ಟಿ ಮಾಡಲಾದ ಉತ್ಪನ್ನಗಳು",
      stats_orders: "ಪೂರ್ಣಗೊಂಡ ಒಟ್ಟು ಆರ್ಡರ್",
      manage_products: "ಅನುಮೋದನೆ ಬಾಕಿ ಇರುವ ಉತ್ಪನ್ನಗಳು",
      manage_users: "ಬಳಕೆದಾರರ ಪಟ್ಟಿ & ಬದಲಾವಣೆಗಳು",
      btn_approve: "ಉತ್ಪನ್ನ ಅನುಮೋದಿಸಿ",
      btn_reject: "ನಿರಾಕರಿಸಿ / ತೆಗೆದುಹಾಕಿ",
      no_pending_products: "ಅನುಮೋದನೆಗಾಗಿ ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಬಾಕಿ ಇಲ್ಲ.",
      column_user: "ಬಳಕೆದಾರರು",
      column_role: "ಪ್ರಸ್ತುತ ಪಾತ್ರ",
      column_actions: "ಕ್ರಮಗಳು",
      btn_make_admin: "ನಿರ್ವಾಹಕರನ್ನಾಗಿ ಮಾಡಿ",
      btn_make_farmer: "ರೈತರನ್ನಾಗಿ ಮಾಡಿ"
    }
  }
};

// Simple helper function to translate strings with placeholders
export function getTranslation(lang: Language, keyPath: string, placeholders?: Record<string, string | number>): string {
  const parts = keyPath.split('.');
  let current: any = translations[lang] || translations['en'];
  
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      // Fallback to English
      let englishFallback: any = translations['en'];
      for (const enPart of parts) {
        if (englishFallback && typeof englishFallback === 'object' && enPart in englishFallback) {
          englishFallback = englishFallback[enPart];
        } else {
          englishFallback = keyPath;
          break;
        }
      }
      current = englishFallback;
      break;
    }
  }

  let text = typeof current === 'string' ? current : keyPath;

  if (placeholders) {
    Object.entries(placeholders).forEach(([key, val]) => {
      text = text.replace(`{${key}}`, String(val));
    });
  }

  return text;
}
