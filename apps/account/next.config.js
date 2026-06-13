const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./LoginPage": "./components/LoginPage",
  "./RegisterPage": "./components/RegisterPage",
  "./AccountDashboard": "./components/AccountDashboard",
  "./AddressesPage": "./components/AddressesPage",
  "./PaymentMethodsPage": "./components/PaymentMethodsPage",
  "./WishlistPage": "./components/WishlistPage",
  "./SettingsPage": "./components/SettingsPage",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("account", exposes);
