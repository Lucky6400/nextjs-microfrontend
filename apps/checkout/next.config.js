const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./GuestCheckoutGate": "./components/GuestCheckoutGate",
  "./ShippingPage": "./components/ShippingPage",
  "./ReviewPage": "./components/ReviewPage",
  "./PaymentPage": "./components/PaymentPage",
  "./PaymentSuccessPage": "./components/PaymentSuccessPage",
  "./OrderReceiptPage": "./components/OrderReceiptPage",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("checkout", exposes);
