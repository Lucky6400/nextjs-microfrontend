import type { Review } from "@repo/types";

const AUTHORS = [
  "Alex M.",
  "Jordan K.",
  "Sam R.",
  "Taylor P.",
  "Casey L.",
  "Morgan D.",
  "Riley S.",
  "Jamie W.",
  "Avery T.",
  "Quinn H.",
  "Blake N.",
  "Drew C.",
  "Skyler F.",
  "Reese B.",
  "Parker G.",
];

const TITLES = [
  "Exceeded expectations",
  "Solid purchase",
  "Great value",
  "Would buy again",
  "Impressive quality",
  "Good but not perfect",
  "Love it",
  "Works as advertised",
  "Fast shipping, great product",
  "Highly recommend",
  "Decent for the price",
  "A few minor issues",
  "Perfect for daily use",
  "Premium feel",
  "Better than competitors",
];

const BODIES = [
  "Setup was quick and the build quality feels premium. I've been using it daily for two weeks without any issues.",
  "Arrived earlier than expected. Packaging was secure and the product matches the photos exactly.",
  "Performance is strong for the price point. Battery life has been consistent with the specs listed.",
  "Customer support answered my pre-purchase questions quickly. The item itself performs well in real-world use.",
  "Sound quality is clear and balanced. Comfort is good for long sessions, though the fit took a day to adjust to.",
  "Display is sharp and responsive. Minor software quirks on day one, but updates resolved them.",
  "Materials feel durable and the design is clean. It integrates nicely with the rest of my setup.",
  "Easy to configure and intuitive controls. Would recommend to anyone comparing options in this range.",
  "Not flawless, but the pros outweigh the cons. Good balance of features and reliability.",
  "I've tried similar products from other brands and this one stands out for consistency and polish.",
  "Shipping was fast and the unit passed my stress test without overheating or throttling.",
  "The included accessories are useful rather than filler. Documentation could be clearer, but support helped.",
  "Color accuracy and brightness are excellent. Perfect for both work and entertainment.",
  "Noise isolation works better than I expected. Commute-friendly and comfortable.",
  "After a month of use, still performing like new. Happy with this purchase overall.",
];

const PRODUCT_IDS = Array.from({ length: 20 }, (_, i) => `prod-${String(i + 1).padStart(3, "0")}`);

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

function buildSeedReviews(): Review[] {
  const reviews: Review[] = [];

  for (let i = 0; i < 55; i += 1) {
    const productId = PRODUCT_IDS[i % PRODUCT_IDS.length];
    const rating = [5, 5, 4, 4, 5, 3, 4, 5, 4, 5, 2, 4, 5, 4, 3][i % 15];
    reviews.push({
      id: `seed-review-${String(i + 1).padStart(3, "0")}`,
      productId,
      author: AUTHORS[i % AUTHORS.length],
      rating,
      title: TITLES[i % TITLES.length],
      body: BODIES[i % BODIES.length],
      createdAt: daysAgo(i * 3 + 1),
      verified: i % 3 !== 0,
    });
  }

  return reviews;
}

export const seedReviews: Review[] = buildSeedReviews();

export function getSeedReviewsForProduct(productId: string): Review[] {
  return seedReviews.filter((review) => review.productId === productId);
}
