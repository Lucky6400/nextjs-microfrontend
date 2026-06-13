import type { FaqEntry } from "@repo/types";

export const faqEntries: FaqEntry[] = [
  {
    id: "faq_001",
    category: "Orders",
    question: "How do I check my order status?",
    answer:
      "Sign in to your account and visit the Orders page to see real-time status updates. You can also use the Order Tracking page with your order ID to view shipping milestones without signing in.",
  },
  {
    id: "faq_002",
    category: "Orders",
    question: "Can I change or cancel an order after placing it?",
    answer:
      "Orders can be modified or cancelled within one hour of placement while they are still in the 'placed' status. After that, our warehouse may have already begun processing. Contact support for urgent changes.",
  },
  {
    id: "faq_003",
    category: "Orders",
    question: "Will I receive an email confirmation?",
    answer:
      "Yes. A confirmation email is sent immediately after checkout with your order number, item summary, and estimated delivery window. Check your spam folder if you do not see it within a few minutes.",
  },
  {
    id: "faq_004",
    category: "Shipping",
    question: "How long does standard shipping take?",
    answer:
      "Standard shipping typically arrives within 5–7 business days in the continental United States. Alaska, Hawaii, and U.S. territories may require 7–14 business days depending on the carrier route.",
  },
  {
    id: "faq_005",
    category: "Shipping",
    question: "Do you offer expedited shipping?",
    answer:
      "Yes. Expedited (2–3 business days) and overnight options are available at checkout for most addresses. Cutoff times vary by warehouse but are generally 2:00 PM local time on business days.",
  },
  {
    id: "faq_006",
    category: "Shipping",
    question: "Is free shipping available?",
    answer:
      "Orders over $75 qualify for free standard shipping within the continental U.S. Promotional free-shipping codes may also apply during seasonal sales and are shown at checkout.",
  },
  {
    id: "faq_007",
    category: "Returns",
    question: "What is your return window?",
    answer:
      "Most items can be returned within 30 days of delivery for a full refund. Items must be unused, in original packaging, and accompanied by proof of purchase. Final-sale items are excluded.",
  },
  {
    id: "faq_008",
    category: "Returns",
    question: "How do I start a return?",
    answer:
      "Go to the Returns page, select the order, choose the items you wish to return, and submit your request. You will receive a prepaid shipping label by email once the return is approved.",
  },
  {
    id: "faq_009",
    category: "Returns",
    question: "When will I receive my refund?",
    answer:
      "Refunds are issued within 5–7 business days after we receive and inspect your return. The credit will appear on your original payment method. Bank processing times may add 2–3 additional days.",
  },
  {
    id: "faq_010",
    category: "Account",
    question: "How do I reset my password?",
    answer:
      "Click 'Forgot password' on the sign-in page and enter your email address. You will receive a secure link valid for 24 hours. If you signed up with a social provider, use that provider's password reset flow.",
  },
  {
    id: "faq_011",
    category: "Account",
    question: "Can I save multiple shipping addresses?",
    answer:
      "Yes. Signed-in customers can store up to ten addresses in their account profile. Set a default address for faster checkout, and edit or remove addresses at any time from Account Settings.",
  },
  {
    id: "faq_012",
    category: "Account",
    question: "How does the loyalty program work?",
    answer:
      "Meridian Rewards members earn one point per dollar spent. Points can be redeemed for discounts on future purchases. Bonus points are awarded during member-only events and on your birthday month.",
  },
  {
    id: "faq_013",
    category: "Products",
    question: "Are product images accurate?",
    answer:
      "We photograph all products in studio lighting to represent colors and details as faithfully as possible. Minor variations may occur due to screen settings or natural material differences in textiles and wood grains.",
  },
  {
    id: "faq_014",
    category: "Products",
    question: "Do you restock sold-out items?",
    answer:
      "Popular items are restocked regularly. Use the 'Notify Me' button on a product page to receive an email when an item is back in stock. Limited-edition collaborations may not be restocked.",
  },
  {
    id: "faq_015",
    category: "Products",
    question: "Can I buy a gift card?",
    answer:
      "Digital and physical gift cards are available in denominations from $25 to $500. Digital cards are delivered by email within minutes. Physical cards ship via standard mail and make great gifts.",
  },
  {
    id: "faq_016",
    category: "Payments",
    question: "Which payment methods do you accept?",
    answer:
      "We accept Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay, and PayPal. Buy-now-pay-later options through Affirm are available on orders over $50.",
  },
  {
    id: "faq_017",
    category: "Payments",
    question: "Is my payment information secure?",
    answer:
      "All transactions are encrypted with TLS 1.3 and processed through PCI-DSS compliant payment providers. We never store full card numbers on our servers—only the last four digits for display purposes.",
  },
  {
    id: "faq_018",
    category: "Stores",
    question: "Can I pick up an online order in store?",
    answer:
      "Yes. Select 'Buy Online, Pick Up In Store' at checkout and choose your preferred location. You will receive a notification when your order is ready, usually within 2–4 hours during business hours.",
  },
  {
    id: "faq_019",
    category: "Stores",
    question: "Do stores price-match the website?",
    answer:
      "Our stores honor the same sale prices shown on meridian.com for identical in-stock items. Present the online listing to a store associate at the time of purchase to receive the matched price.",
  },
  {
    id: "faq_020",
    category: "Support",
    question: "How can I contact customer support?",
    answer:
      "Reach us via the Contact page, live chat widget, or by calling 1-800-MERIDIAN (Mon–Fri 8am–8pm ET). Average email response time is under 24 hours on business days.",
  },
];

export const faqCategories = [...new Set(faqEntries.map((f) => f.category))];
