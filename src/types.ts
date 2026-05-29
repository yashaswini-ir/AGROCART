export type UserRole = 'customer' | 'farmer' | 'admin';
export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';
export type PaymentMethod = 'qr_code' | 'cod';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  preferredLanguage: 'en' | 'hi' | 'kn';
  address?: string;
  createdAt: string;
}

export interface FarmerProfile {
  userId: string;
  farmerName: string;
  farmLocation: string;
  upiId: string;
  qrCodeImage?: string;
  createdAt?: string;
}

export interface Product {
  productId: string;
  productName: string;
  images: string[];
  category: string; // 'Vegetables' | 'Fruits' | 'Grains' | 'Dairy'
  price: number;
  stock: number;
  farmerId: string;
  farmerName: string;
  description?: string;
  approved: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    images?: string[];
  }[];
  totalAmount: number;
  orderStatus: OrderStatus;
  paymentMethod: PaymentMethod;
  upiTransactionId?: string;
  deliveryAddress: string;
  farmerId: string;
  createdAt: string;
}
