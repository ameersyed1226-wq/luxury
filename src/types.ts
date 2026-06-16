export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: 'Oud' | 'Floral' | 'Fresh' | 'Oriental' | 'Woody';
  image: string;
  images: string[];
  description: string;
  ingredients: string[];
  stock: number;
  volume: string;
  isBestseller: boolean;
  isFeatured: boolean;
  createdAt?: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVolume: string;
}

export interface SavedAddress {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  phone: string;
  isDefault: boolean;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  isAdmin: boolean;
  wishlist: string[]; // array of product ids
  savedAddresses: SavedAddress[];
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
    image: string;
    volume: string;
  }[];
  totalAmount: number;
  paymentMethod: 'Credit Card' | 'UPI' | 'PayPal' | 'Cash on Delivery';
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  shippingAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
  };
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export type ActiveTab = 'dashboard' | 'history' | 'wishlist' | 'addresses';
export type AdminTab = 'analytics' | 'products' | 'orders' | 'customers';
export type ScreenState = 'home' | 'collection' | 'details' | 'about' | 'cart' | 'checkout' | 'auth' | 'profile' | 'admin' | 'order-confirmation';
