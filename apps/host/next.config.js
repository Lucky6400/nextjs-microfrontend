const { NextFederationPlugin } = require("@module-federation/nextjs-mf");
const { stripIncompatibleResolvePlugins, MF_SHARED } = require("../../scripts/mf-config");

const SHOP_URL = process.env.SHOP_URL || "http://localhost:3001";
const CART_URL = process.env.CART_URL || "http://localhost:3002";
const CHECKOUT_URL = process.env.CHECKOUT_URL || "http://localhost:3003";
const REVIEWS_URL = process.env.REVIEWS_URL || "http://localhost:3004";
const ACCOUNT_URL = process.env.ACCOUNT_URL || "http://localhost:3005";
const ORDERS_URL = process.env.ORDERS_URL || "http://localhost:3006";
const CONTENT_URL = process.env.CONTENT_URL || "http://localhost:3007";

function remoteEntry(baseUrl, name) {
  return `${name}@${baseUrl}/_next/static/chunks/remoteEntry.js`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
  transpilePackages: ["@repo/ui", "@repo/types", "@repo/storage", "@repo/event-bus"],
  webpack(config, options) {
    stripIncompatibleResolvePlugins(config);

    const remoteScopes = ["shop", "cart", "checkout", "reviews", "account", "orders", "content"];

    if (options.isServer) {
      const currentExternals = config.externals ?? [];
      config.externals = [
        ...(Array.isArray(currentExternals) ? currentExternals : [currentExternals]),
        function remoteExternalHandler(
          { request },
          callback
        ) {
          if (request && remoteScopes.some((scope) => request.startsWith(`${scope}/`))) {
            return callback(null, `commonjs ${request}`);
          }
          callback();
        },
      ];
    }

    if (!options.isServer) {
      config.plugins.push(
        new NextFederationPlugin({
          name: "host",
          filename: "static/chunks/remoteEntry.js",
          remotes: {
            shop: remoteEntry(SHOP_URL, "shop"),
            cart: remoteEntry(CART_URL, "cart"),
            checkout: remoteEntry(CHECKOUT_URL, "checkout"),
            reviews: remoteEntry(REVIEWS_URL, "reviews"),
            account: remoteEntry(ACCOUNT_URL, "account"),
            orders: remoteEntry(ORDERS_URL, "orders"),
            content: remoteEntry(CONTENT_URL, "content"),
          },
          shared: MF_SHARED,
          extraOptions: {
            enableImageLoaderFix: true,
            enableUrlLoaderFix: true,
          },
        })
      );
    }

    return config;
  },
};

module.exports = nextConfig;
