export const STORAGE_KEYS = {
  cart: "meridian:cart",
  wishlist: "meridian:wishlist",
  orders: "meridian:orders",
  returns: "meridian:returns",
  reviews: "meridian:reviews",
  auth: "meridian:auth",
  addresses: "meridian:addresses",
  paymentMethods: "meridian:payment-methods",
  settings: "meridian:settings",
  recentlyViewed: "meridian:recently-viewed",
  compare: "meridian:compare",
  checkoutDraft: "meridian:checkout-draft",
  promo: "meridian:promo",
  chat: "meridian:chat",
  cookieConsent: "meridian:cookie-consent",
  contactSubmissions: "meridian:contact-submissions",
  newsletter: "meridian:newsletter",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export type Brand = {
  id: string;
  name: string;
  slug: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  productCount: number;
};

export type ProductSpecs = Record<string, string>;

export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brandId: string;
  categoryId: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  longDescription: string;
  imageUrl: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
  specs: ProductSpecs;
  isDeal?: boolean;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

export type WishlistItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  addedAt: string;
};

export type OrderStatus = "placed" | "processing" | "shipped" | "delivered" | "cancelled";

export type OrderTimelineEvent = {
  status: OrderStatus;
  label: string;
  timestamp: string;
  completed: boolean;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};

export type ShippingAddress = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
};

export type Order = {
  id: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  timeline: OrderTimelineEvent[];
  shippingAddress: ShippingAddress;
  email: string;
  paymentLast4: string;
  promoCode?: string;
  createdAt: string;
};

export type ReturnStatus = "requested" | "approved" | "shipped" | "received" | "refunded";

export type ReturnRequest = {
  id: string;
  orderId: string;
  items: OrderItem[];
  reason: string;
  type: "refund" | "exchange";
  status: ReturnStatus;
  createdAt: string;
  timeline: { status: ReturnStatus; label: string; timestamp: string; completed: boolean }[];
};

export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  loyaltyPoints: number;
};

export type AuthSession = {
  user: AuthUser;
  token: string;
  createdAt: string;
};

export type Address = {
  id: string;
  label: string;
  isDefault: boolean;
} & ShippingAddress;

export type PaymentMethod = {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
};

export type UserSettings = {
  emailNotifications: boolean;
  smsNotifications: boolean;
  marketingEmails: boolean;
};

export type CheckoutDraft = {
  email: string;
  shippingAddress: ShippingAddress;
  step: "shipping" | "review" | "payment";
};

export type PromoCode = {
  code: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  minOrder?: number;
};

export type RetailStore = {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  hours: string;
  imageUrl: string;
};

export type HelpArticle = {
  id: string;
  title: string;
  category: string;
  body: string;
};

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};
