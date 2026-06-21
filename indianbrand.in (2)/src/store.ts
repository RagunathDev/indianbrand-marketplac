import { create } from 'zustand';
import { User, Product, CartItem, Address, Order, Coupon, OrderStatus, TrackingStep } from './types';
import { products, categories, sellers } from './mockData';

export type ActiveView = 
  | 'home' 
  | 'products' 
  | 'product-detail' 
  | 'cart' 
  | 'checkout' 
  | 'order-success' 
  | 'order-tracking' 
  | 'about' 
  | 'faq' 
  | 'contact' 
  | 'customer-dash' 
  | 'seller-dash' 
  | 'admin-dash' 
  | 'auth';

interface AuthState {
  currentView: ActiveView;
  currentUser: User | null;
  selectedProduct: Product | null;
  selectedOrderId: string | null;
  
  // Cart
  cart: CartItem[];
  appliedCoupon: Coupon | null;
  
  // Wishlist
  wishlist: string[]; // product IDs
  
  // User Profile addresses
  addresses: Address[];
  
  // Order history
  orders: Order[];
  
  // Search & Filters State
  searchQuery: string;
  selectedCategoryId: string | null;
  selectedBrandId: string | null;
  priceRange: [number, number];
  minimumRating: number;
  sortBy: 'newest' | 'popular' | 'best-rating' | 'price-low-high' | 'price-high-low';
  
  // Actions
  setView: (view: ActiveView) => void;
  setUserRole: (role: 'customer' | 'seller' | 'admin') => void;
  login: (email: string, role: 'customer' | 'seller' | 'admin', name?: string, phone?: string) => void;
  logout: () => void;
  setSelectedProduct: (product: Product | null) => void;
  setSelectedOrderId: (orderId: string | null) => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Address Actions
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  
  // Order Actions
  placeOrder: (address: Address, paymentMethod: string) => Order;
  cancelOrder: (orderId: string) => void;
  
  // Filter Actions
  setFilters: (filters: Partial<{
    searchQuery: string;
    selectedCategoryId: string | null;
    selectedBrandId: string | null;
    priceRange: [number, number];
    minimumRating: number;
    sortBy: 'newest' | 'popular' | 'best-rating' | 'price-low-high' | 'price-high-low';
  }>) => void;
  resetFilters: () => void;
}

const mockMumbleUser: User = {
  id: 'usr-customer',
  name: 'Rajesh Patel',
  email: 'rajesh.patel@mumbaistar.in',
  role: 'customer',
  phone: '+91 98765 43210',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
  loyaltyPoints: 350,
};

const initialAddresses: Address[] = [
  {
    id: 'addr-1',
    name: 'Rajesh Patel (Home)',
    phone: '+91 98765 43210',
    street: 'Flat 402, Shivshakti Towers, Senapati Bapat Marg, Lower Parel',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400013',
    isDefault: true,
    type: 'home',
  },
  {
    id: 'addr-2',
    name: 'Rajesh Patel (Work)',
    phone: '+91 98765 99999',
    street: '6th Floor, WeWork K Raheja Platinum, Sag Baug Road, Marol',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400059',
    isDefault: false,
    type: 'work',
  }
];

export const useStore = create<AuthState>((set, get) => ({
  currentView: 'home',
  currentUser: mockMumbleUser,
  selectedProduct: null,
  selectedOrderId: null,
  
  cart: [],
  appliedCoupon: null,
  wishlist: ['prod-1', 'prod-2'], // default wishlisted items
  addresses: initialAddresses,
  orders: [],
  
  // Filters initial state
  searchQuery: '',
  selectedCategoryId: null,
  selectedBrandId: null,
  priceRange: [0, 45000],
  minimumRating: 0,
  sortBy: 'popular',
  
  setView: (view) => set({ currentView: view }),
  
  setUserRole: (role) => {
    if (role === 'customer') {
      set({
        currentUser: mockMumbleUser,
      });
    } else if (role === 'seller') {
      set({
        currentUser: {
          id: 'usr-seller',
          name: 'Deccan Artisans Ltd',
          email: 'partner@deccanartisans.com',
          role: 'seller',
          phone: '+91 80 4123 4567',
          avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80',
          loyaltyPoints: 0,
        }
      });
    } else {
      set({
        currentUser: {
          id: 'usr-admin',
          name: 'Amitabh Sharma (Lead)',
          email: 'admin.sharma@indianbrand.in',
          role: 'admin',
          phone: '+91 11 2345 6789',
          avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80',
          loyaltyPoints: 0,
        }
      });
    }
  },
  
  login: (email, role, name, phone) => {
    const defaultAvatars = {
      customer: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80',
      seller: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80',
      admin: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80'
    };
    set({
      currentUser: {
        id: `usr-${Date.now()}`,
        name: name || (email.split('@')[0] === 'rajesh.patel' ? 'Rajesh Patel' : email.split('@')[0].toUpperCase()),
        email: email,
        role: role,
        phone: phone || '+91 98765 43210',
        avatarUrl: defaultAvatars[role],
        loyaltyPoints: role === 'customer' ? 350 : 0
      }
    });
  },

  logout: () => {
    set({ currentUser: null });
  },
  
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setSelectedOrderId: (orderId) => set({ selectedOrderId: orderId }),
  
  addToCart: (product, quantity, color, size) => {
    const { cart } = get();
    // Unique ID for color/size combo
    const itemId = `${product.id}-${color || ''}-${size || ''}`;
    const existing = cart.find(item => item.id === itemId);
    
    if (existing) {
      set({
        cart: cart.map(item => 
          item.id === itemId 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        )
      });
    } else {
      set({
        cart: [...cart, { id: itemId, product, quantity, selectedColor: color, selectedSize: size }]
      });
    }
  },
  
  removeFromCart: (cartItemId) => {
    set({ cart: get().cart.filter(item => item.id !== cartItemId) });
  },
  
  updateQuantity: (cartItemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(cartItemId);
      return;
    }
    set({
      cart: get().cart.map(item => 
        item.id === cartItemId ? { ...item, quantity } : item
      )
    });
  },
  
  clearCart: () => set({ cart: [], appliedCoupon: null }),
  
  applyCoupon: (code) => {
    const cleanCode = code.toUpperCase().trim();
    const availableCoupons: Coupon[] = [
      { id: 'c1', code: 'SWADESHI', discountPercent: 15, minOrderValue: 1500, description: '15% Off on premium homegrown items on transactions over ₹1,500', expiryDate: '2026-12-31', isActive: true },
      { id: 'c2', code: 'JAIHIND', discountPercent: 20, minOrderValue: 5000, description: 'Flat 20% Off heavy festive collections on orders over ₹5,000', expiryDate: '2026-12-31', isActive: true },
      { id: 'c3', code: 'FESTIVE10', discountPercent: 10, minOrderValue: 500, description: '10% Off on standard products on transactions over ₹500', expiryDate: '2026-10-31', isActive: true },
    ];
    
    const found = availableCoupons.find(c => c.code === cleanCode && c.isActive);
    if (found) {
      set({ appliedCoupon: found });
      return true;
    }
    return false;
  },
  
  removeCoupon: () => set({ appliedCoupon: null }),
  
  toggleWishlist: (productId) => {
    const { wishlist } = get();
    if (wishlist.includes(productId)) {
      set({ wishlist: wishlist.filter(id => id !== productId) });
    } else {
      set({ wishlist: [...wishlist, productId] });
    }
  },
  
  isInWishlist: (productId) => {
    return get().wishlist.includes(productId);
  },
  
  addAddress: (address) => {
    const list = get().addresses;
    let nextList = [...list, { ...address, id: `addr-${Date.now()}` }];
    if (address.isDefault) {
      nextList = nextList.map(a => a.id === address.id ? a : { ...a, isDefault: false });
    }
    set({ addresses: nextList });
  },
  
  removeAddress: (id) => {
    set({ addresses: get().addresses.filter(a => a.id !== id) });
  },
  
  setDefaultAddress: (id) => {
    set({
      addresses: get().addresses.map(a => 
        a.id === id ? { ...a, isDefault: true } : { ...a, isDefault: false }
      )
    });
  },
  
  placeOrder: (address, paymentMethod) => {
    const { cart, appliedCoupon } = get();
    
    // Calculate values
    const subtotal = cart.reduce((sum, item) => sum + item.product.currentPrice * item.quantity, 0);
    const discount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.discountPercent / 100)) : 0;
    const shipping = subtotal > 2000 ? 0 : 150;
    const tax = Math.round((subtotal - discount) * 0.18); // 18% GST standard in India
    const total = subtotal - discount + shipping + tax;
    
    const orderId = `OD-${100000 + Math.floor(Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      status: 'processing',
      items: [...cart],
      address,
      paymentMethod,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      trackingHistory: [
        { status: 'pending', timestamp: new Date().toISOString(), title: 'Order Placed', description: 'Your transaction has been accepted and is registered under verification.', isCompleted: true },
        { status: 'processing', timestamp: new Date().toISOString(), title: 'Order Processed', description: 'Vendor approved inventory holds and items packing commenced.', isCompleted: true },
        { status: 'shipped', timestamp: '', title: 'Dispatched', description: 'Handed over to Indian Post Speed services / BlueDart ground routes.', isCompleted: false },
        { status: 'out_for_delivery', timestamp: '', title: 'Out For Delivery', description: 'Local terminal hub courier assigned to your postal zone.', isCompleted: false },
        { status: 'delivered', timestamp: '', title: 'Delivered Successfully', description: 'Package handed over with OTP match.', isCompleted: false },
      ]
    };
    
    // Add to history and clear the cart
    const updatedOrders = [newOrder, ...get().orders];
    
    // Reward loyalty points
    const pointScore = Math.floor(total / 100);
    const userToReward = get().currentUser ? {
      ...get().currentUser!,
      loyaltyPoints: get().currentUser!.loyaltyPoints + pointScore
    } : null;
    
    set({
      orders: updatedOrders,
      selectedOrderId: orderId,
      currentUser: userToReward,
      cart: [],
      appliedCoupon: null,
      currentView: 'order-success'
    });
    
    return newOrder;
  },
  
  cancelOrder: (orderId) => {
    set({
      orders: get().orders.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            status: 'cancelled',
            trackingHistory: order.trackingHistory.map(step => 
              step.status === 'pending' || step.status === 'processing'
                ? step
                : { ...step, title: 'Cancelled', description: 'This order was cancelled by the buyer.', isCompleted: true }
            )
          };
        }
        return order;
      })
    });
  },
  
  setFilters: (filters) => {
    set((state) => ({
      ...state,
      ...filters
    }));
  },
  
  resetFilters: () => {
    set({
      searchQuery: '',
      selectedCategoryId: null,
      selectedBrandId: null,
      priceRange: [0, 45000],
      minimumRating: 0,
      sortBy: 'popular'
    });
  }
}));
