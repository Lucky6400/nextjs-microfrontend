const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./MiniCart": "./components/MiniCart",
  "./CartPage": "./components/CartPage",
  "./PromoCodeInput": "./components/PromoCodeInput",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("cart", exposes);
