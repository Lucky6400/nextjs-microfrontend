import type { HelpArticle } from "@repo/types";

export const helpArticles: HelpArticle[] = [
  {
    id: "help_001",
    title: "Getting started with your Meridian account",
    category: "Account",
    body: "Creating a Meridian account lets you track orders, save addresses, and earn loyalty points. Visit the sign-up page and enter your email address. You will receive a verification link—click it to activate your account. Once signed in, complete your profile by adding a shipping address and optional phone number for delivery updates. Your dashboard shows recent orders, saved items, and reward balance at a glance.",
  },
  {
    id: "help_002",
    title: "Understanding order statuses",
    category: "Orders",
    body: "Orders move through several stages: Placed (received), Processing (being prepared), Shipped (handed to the carrier), Delivered (arrived at your address), or Cancelled. Each stage appears on your order timeline with a timestamp. If an order stays in Processing longer than expected during peak seasons, check your email for delay notifications or contact support with your order ID.",
  },
  {
    id: "help_003",
    title: "Tracking a package",
    category: "Shipping",
    body: "When your order ships, you will receive an email with a tracking number and carrier link. You can also use the Order Tracking page on our site—enter your order ID to see the same milestone timeline without hunting through email. Tracking updates typically appear within 24 hours of the label being created. International shipments may have longer gaps between scans.",
  },
  {
    id: "help_004",
    title: "Shipping options explained",
    category: "Shipping",
    body: "Standard shipping (5–7 business days) is free on orders over $75. Expedited shipping (2–3 business days) and overnight delivery are available at checkout for an additional fee. Delivery estimates begin once the order leaves our warehouse, not at the time of purchase. PO boxes and APO/FPO addresses receive USPS service only; oversized items may not be eligible.",
  },
  {
    id: "help_005",
    title: "How to start a return",
    category: "Returns",
    body: "Navigate to the Returns page and click 'Start a Return.' Select the order, check the items you want to send back, choose a reason, and indicate whether you prefer a refund or exchange. After submission, our team reviews the request within one business day. Approved returns include a prepaid label sent to your email. Pack items securely in the original packaging when possible.",
  },
  {
    id: "help_006",
    title: "Exchange vs. refund",
    category: "Returns",
    body: "A refund returns the purchase amount to your original payment method after we receive and inspect the item. An exchange ships a replacement item once your return is approved—you may select a different size or color if in stock. Exchanges often arrive faster than waiting for a refund and reordering. If the replacement is unavailable, we will issue a full refund instead.",
  },
  {
    id: "help_007",
    title: "Applying promo codes",
    category: "Checkout",
    body: "Enter your promo code in the cart before proceeding to checkout. Valid codes display a green confirmation and adjust your order total immediately. Some codes require a minimum purchase or apply only to specific categories. Only one promo code can be used per order unless stated otherwise in the promotion terms. Gift cards and promo codes cannot be combined on the same item.",
  },
  {
    id: "help_008",
    title: "Managing payment methods",
    category: "Account",
    body: "Saved cards appear in Account Settings under Payment Methods. Add a new card during checkout by checking 'Save for future purchases,' or add one directly in settings. You can set a default card and remove expired methods at any time. For security, we display only the card brand and last four digits. Full numbers are never visible after the initial entry.",
  },
  {
    id: "help_009",
    title: "Wishlist and saved items",
    category: "Shopping",
    body: "Click the heart icon on any product to add it to your wishlist. Wishlisted items sync across devices when you are signed in. Use your wishlist to track price drops—we send optional email alerts when saved items go on sale. Remove items by clicking the heart again. Wishlist data is stored locally for guests and in your account for signed-in users.",
  },
  {
    id: "help_010",
    title: "Product care guides",
    category: "Products",
    body: "Care instructions are listed on each product page under the Details tab. Most apparel should be washed cold and hung to dry to preserve color and fit. Leather goods benefit from occasional conditioning. Home goods with natural materials may require specific cleaning products—avoid harsh chemicals unless specified. When in doubt, contact support before attempting stain removal.",
  },
  {
    id: "help_011",
    title: "In-store pickup instructions",
    category: "Stores",
    body: "Select a store at checkout and choose the BOPIS (Buy Online, Pick Up In Store) option. You will receive an email and text when your order is ready—usually within 2–4 hours. Bring a photo ID and your order confirmation to the pickup counter. Orders not collected within seven days are returned to inventory and your payment is refunded automatically.",
  },
  {
    id: "help_012",
    title: "Meridian Rewards overview",
    category: "Account",
    body: "Members earn one point per dollar on eligible purchases. Every 100 points equals $5 off a future order. Points post within 48 hours of delivery. Bonus events, such as double-point weekends, are announced in our newsletter. Points expire after 12 months of account inactivity. Sign in before checkout to ensure points are credited to the correct account.",
  },
  {
    id: "help_013",
    title: "Reporting a damaged item",
    category: "Support",
    body: "If your order arrives damaged, photograph the packaging and product within 48 hours of delivery. Contact support with your order ID and photos attached. We will arrange a replacement or refund at no extra cost and may request return of the damaged item. Do not discard damaged goods until our team confirms next steps.",
  },
  {
    id: "help_014",
    title: "International shipping",
    category: "Shipping",
    body: "We currently ship to Canada, the United Kingdom, and select European Union countries. Duties and taxes are calculated at checkout where possible. Delivery times range from 7–21 business days depending on destination and customs processing. Some restricted items cannot be shipped internationally due to carrier or import regulations.",
  },
  {
    id: "help_015",
    title: "Privacy and data requests",
    category: "Privacy",
    body: "You may request a copy of your personal data or ask us to delete your account by emailing privacy@meridian.com. We respond to verified requests within 30 days. Deleting your account removes order history and loyalty points permanently. Marketing preferences can be updated anytime in Account Settings without deleting your account.",
  },
];

export const helpCategories = [...new Set(helpArticles.map((a) => a.category))];
