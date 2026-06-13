const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./HomePage": "./components/pages/HomePage",
  "./ProductsPage": "./components/pages/ProductsPage",
  "./ProductDetailPage": "./components/pages/ProductDetailPage",
  "./CategoriesPage": "./components/pages/CategoriesPage",
  "./CategoryProductsPage": "./components/pages/CategoryProductsPage",
  "./SearchPage": "./components/pages/SearchPage",
  "./DealsPage": "./components/pages/DealsPage",
  "./ComparePage": "./components/pages/ComparePage",
  "./ProductCard": "./components/ProductCard",
  "./SearchAutocomplete": "./components/SearchAutocomplete",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("shop", exposes);
