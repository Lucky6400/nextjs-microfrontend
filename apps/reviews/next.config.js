const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./ReviewList": "./components/ReviewList",
  "./ReviewForm": "./components/ReviewForm",
  "./ReviewSummary": "./components/ReviewSummary",
  "./ProductReviewsSection": "./components/ProductReviewsSection",
  "./RatingStars": "./components/RatingStars",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("reviews", exposes);
