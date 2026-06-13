import { emitStorageChange } from "@repo/event-bus";
import type {
  Address,
  AuthSession,
  CartItem,
  ChatMessage,
  CheckoutDraft,
  Order,
  PaymentMethod,
  ReturnRequest,
  Review,
  UserSettings,
  WishlistItem,
} from "@repo/types";
import { STORAGE_KEYS } from "@repo/types";

function readJson<T>(key: string, fallback: T, session = false): T {
  if (typeof window === "undefined") return fallback;
  try {
    const store = session ? sessionStorage : localStorage;
    const raw = store.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown, session = false): void {
  if (typeof window === "undefined") return;
  const store = session ? sessionStorage : localStorage;
  store.setItem(key, JSON.stringify(value));
  emitStorageChange(key as (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]);
}

export function getCart(): CartItem[] {
  return readJson<CartItem[]>(STORAGE_KEYS.cart, []);
}

export function setCart(items: CartItem[]): void {
  writeJson(STORAGE_KEYS.cart, items);
}

export function addToCart(item: Omit<CartItem, "quantity">, qty = 1): CartItem[] {
  const cart = getCart();
  const existing = cart.find((c) => c.productId === item.productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ ...item, quantity: qty });
  }
  setCart(cart);
  return cart;
}

export function updateCartQuantity(productId: string, quantity: number): CartItem[] {
  const cart = getCart()
    .map((c) => (c.productId === productId ? { ...c, quantity } : c))
    .filter((c) => c.quantity > 0);
  setCart(cart);
  return cart;
}

export function removeFromCart(productId: string): CartItem[] {
  const cart = getCart().filter((c) => c.productId !== productId);
  setCart(cart);
  return cart;
}

export function clearCart(): void {
  setCart([]);
}

export function getCartCount(): number {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

export function getCartSubtotal(): number {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function getWishlist(): WishlistItem[] {
  return readJson<WishlistItem[]>(STORAGE_KEYS.wishlist, []);
}

export function setWishlist(items: WishlistItem[]): void {
  writeJson(STORAGE_KEYS.wishlist, items);
}

export function toggleWishlist(item: Omit<WishlistItem, "addedAt">): boolean {
  const list = getWishlist();
  const idx = list.findIndex((w) => w.productId === item.productId);
  if (idx >= 0) {
    list.splice(idx, 1);
    setWishlist(list);
    return false;
  }
  list.push({ ...item, addedAt: new Date().toISOString() });
  setWishlist(list);
  return true;
}

export function isInWishlist(productId: string): boolean {
  return getWishlist().some((w) => w.productId === productId);
}

export function getOrders(): Order[] {
  return readJson<Order[]>(STORAGE_KEYS.orders, []);
}

export function addOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  writeJson(STORAGE_KEYS.orders, orders);
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find((o) => o.id === id);
}

export function getReturns(): ReturnRequest[] {
  return readJson<ReturnRequest[]>(STORAGE_KEYS.returns, []);
}

export function addReturn(ret: ReturnRequest): void {
  const list = getReturns();
  list.unshift(ret);
  writeJson(STORAGE_KEYS.returns, list);
}

export function getReturnById(id: string): ReturnRequest | undefined {
  return getReturns().find((r) => r.id === id);
}

export function getReviews(): Review[] {
  return readJson<Review[]>(STORAGE_KEYS.reviews, []);
}

export function addReview(review: Review): void {
  const reviews = getReviews();
  reviews.unshift(review);
  writeJson(STORAGE_KEYS.reviews, reviews);
}

export function getProductReviews(productId: string): Review[] {
  return getReviews().filter((r) => r.productId === productId);
}

export function getAuth(): AuthSession | null {
  return readJson<AuthSession | null>(STORAGE_KEYS.auth, null);
}

export function setAuth(session: AuthSession | null): void {
  if (session) {
    writeJson(STORAGE_KEYS.auth, session);
  } else if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEYS.auth);
    emitStorageChange(STORAGE_KEYS.auth);
  }
}

export function getAddresses(): Address[] {
  return readJson<Address[]>(STORAGE_KEYS.addresses, []);
}

export function setAddresses(addresses: Address[]): void {
  writeJson(STORAGE_KEYS.addresses, addresses);
}

export function getPaymentMethods(): PaymentMethod[] {
  return readJson<PaymentMethod[]>(STORAGE_KEYS.paymentMethods, []);
}

export function setPaymentMethods(methods: PaymentMethod[]): void {
  writeJson(STORAGE_KEYS.paymentMethods, methods);
}

export function getSettings(): UserSettings {
  return readJson<UserSettings>(STORAGE_KEYS.settings, {
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
  });
}

export function setSettings(settings: UserSettings): void {
  writeJson(STORAGE_KEYS.settings, settings);
}

export function getRecentlyViewed(): string[] {
  return readJson<string[]>(STORAGE_KEYS.recentlyViewed, []);
}

export function addRecentlyViewed(productId: string): void {
  const list = getRecentlyViewed().filter((id) => id !== productId);
  list.unshift(productId);
  writeJson(STORAGE_KEYS.recentlyViewed, list.slice(0, 12));
}

export function getCompareList(): string[] {
  return readJson<string[]>(STORAGE_KEYS.compare, []);
}

export function toggleCompare(productId: string): string[] {
  let list = getCompareList();
  if (list.includes(productId)) {
    list = list.filter((id) => id !== productId);
  } else if (list.length < 4) {
    list.push(productId);
  }
  writeJson(STORAGE_KEYS.compare, list);
  return list;
}

export function getCheckoutDraft(): CheckoutDraft | null {
  return readJson<CheckoutDraft | null>(STORAGE_KEYS.checkoutDraft, null, true);
}

export function setCheckoutDraft(draft: CheckoutDraft): void {
  writeJson(STORAGE_KEYS.checkoutDraft, draft, true);
}

export function clearCheckoutDraft(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEYS.checkoutDraft);
}

export function getPromoCode(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(STORAGE_KEYS.promo);
}

export function setPromoCode(code: string | null): void {
  if (typeof window === "undefined") return;
  if (code) sessionStorage.setItem(STORAGE_KEYS.promo, code);
  else sessionStorage.removeItem(STORAGE_KEYS.promo);
  emitStorageChange(STORAGE_KEYS.promo);
}

export function getChatMessages(): ChatMessage[] {
  return readJson<ChatMessage[]>(STORAGE_KEYS.chat, [], true);
}

export function addChatMessage(message: ChatMessage): void {
  const messages = getChatMessages();
  messages.push(message);
  writeJson(STORAGE_KEYS.chat, messages, true);
}

export function hasCookieConsent(): boolean {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(STORAGE_KEYS.cookieConsent) === "true";
}

export function setCookieConsent(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.cookieConsent, "true");
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
