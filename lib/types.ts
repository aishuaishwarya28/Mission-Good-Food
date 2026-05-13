// export interface Product {
//   uom_name: string | undefined
//   uom_name: string | undefined
//   value: string
//   sale_price: ReactNode
//   image_url: string
//   id: string
//   name: string
//   productCategoryId:any
//   category: "flours" | "chapati"
//   description: string
//   price: number
//   unit: string
//   image: string
//   inStock: boolean
//   weight?: string
// }

// export interface CartItem {
//   addon: any
//   product: Product
//   quantity: number
// }

// export interface User {
//   id: string
//   name: string
//   email: string
//   phone: string
//   createdAt: string
// }

// export interface Order {
//   id: string
//   userId?: string
//   items: CartItem[]
//   total: number
//   customerInfo: {
//     name: string
//     email: string
//     phone: string
//     address: string
//     city: string
//     pincode: string
//     gatedCommunity?: string
//   }
//   paymentMethod: "upi" | "card" | "cod"
//   paymentDetails?: {
//     upiProvider?: string
//     transactionId?: string
//   }
//   orderDate: string
//   status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
//   estimatedDelivery?: string
//   trackingUpdates?: {
//     status: string
//     message: string
//     timestamp: string
//   }[]
// }



import type { ReactNode } from "react";

export interface Product {
  slug: any;
  parent_category: any;
  name2: string;
  product_attributes: any;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  images?: any[]
  value: any;
  product_id: any;
  uom_name: string;
  product_addons: any;
  id: string;
  name: string;
  productCategoryId: any; // Consider typing this more strictly if possible
  product_category_name: any;
  category: "flours" | "chapati";
  description: string;
  price: number;
  stock?: number;
  rating?: number;
  reviews?: number;
  sale_price?: number;
  unit: string; // Used as primary unit field (replaces uom_name)
  image_url: string; // Consistent with cart-content.tsx
  inStock: boolean;
  weight?: string; // Kept as optional, clarify if needed
}

export interface Addon {
  mAddonGroup: {
    mAddonGroupId: string;
    maxqty: number;
    minqty: number;
    name: string;
    type: string;
  };
  mAddonProduct: {
    mProductId: string;
    name: string;
  };
  mProductAddOnId: string;
  name: string;
  price: number;
}

export interface CartItem {
  slug: any;
  product_category_name: any;
  parent_category: any;
  product: Product;
  quantity: number;
  price: number; // Effective price per unit (addon or product price)
  addon?: Addon; // Optional addon for variants
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  total: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    gatedCommunity?: string;
  };
  paymentMethod: "upi" | "card" | "cod";
  paymentDetails?: {
    upiProvider?: string;
    transactionId?: string;
  };
  orderDate: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  estimatedDelivery?: string;
  trackingUpdates?: {
    status: string;
    message: string;
    timestamp: string;
  }[];
}

export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  price: number
  duration: "monthly" | "quarterly" | "yearly"
  features: string[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Subscription {
  id: string
  planId: string
  customerInfo: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    pincode: string
  }
  startDate: string
  endDate: string
  status: "active" | "cancelled" | "expired" | "paused"
  paymentMethod: "upi" | "card" | "cod"
  autoRenew: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductSubscription {
  id: string
  productId: string
  quantity: number
  frequency: "daily" | "weekly" | "custom"
  customDays?: number[] // 0-6 for Sunday-Saturday
  duration: 30 | 60 | 90 | 180 // days
  customerInfo: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    pincode: string
  }
  startDate: string
  endDate: string
  nextDeliveryDate: string
  status: "active" | "paused" | "cancelled" | "completed"
  paymentMethod: "upi" | "card" | "cod"
  totalPrice: number
  createdAt: string
  updatedAt: string
}

export interface WalletTransaction {
  id: string
  type: "credit" | "debit"
  amount: number
  description: string
  referenceId?: string
  referenceType?: "order" | "refund" | "subscription" | "topup" | "reward"
  createdAt: string
}

export interface Wallet {
  id: string
  userId: string
  email: string
  phone: string
  balance: number
  transactions: WalletTransaction[]
  createdAt: string
  updatedAt: string
}