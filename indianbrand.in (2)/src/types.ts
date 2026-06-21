/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'customer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  loyaltyPoints: number;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  reviewDate: string;
  avatar?: string;
  likesCount: number;
  isVerifiedPurchase: boolean;
  images?: string[];
}

export interface Specification {
  label: string;
  value: string;
}

export interface ProductVariant {
  colors: string[];
  sizes: string[];
}

export interface Product {
  id: string;
  name: string;
  brandId: string;
  brandName: string;
  categoryId: string;
  categoryName: string;
  description: string;
  longDescription?: string;
  currentPrice: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  variants: ProductVariant;
  specifications: Specification[];
  stock: number;
  sellerId: string;
  sellerName: string;
  isFlashSale?: boolean;
  flashSaleEndsAt?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Lucide icon identifier
  description: string;
  imageUrl: string;
}

export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  isTopBrand?: boolean;
}

export interface Seller {
  id: string;
  name: string;
  logoUrl: string;
  rating: number;
  productsCount: number;
  joinDate: string;
  isFeatured?: boolean;
  salesVolume: number;
  returnRate: number;
  responseTime: string; // e.g., "Under 2 hours"
}

export interface CartItem {
  id: string; // unique for item + variant combo
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
  type: 'home' | 'work';
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface TrackingStep {
  status: OrderStatus;
  timestamp: string;
  title: string;
  description: string;
  isCompleted: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: CartItem[];
  address: Address;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  trackingHistory: TrackingStep[];
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  minOrderValue: number;
  description: string;
  expiryDate: string;
  isActive: boolean;
}
