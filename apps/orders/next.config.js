const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./OrdersPage": "./components/OrdersPage",
  "./OrderDetailPage": "./components/OrderDetailPage",
  "./OrderTrackingPage": "./components/OrderTrackingPage",
  "./ReturnsPage": "./components/ReturnsPage",
  "./ReturnDetailPage": "./components/ReturnDetailPage",
  "./NewReturnPage": "./components/NewReturnPage",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("orders", exposes);
