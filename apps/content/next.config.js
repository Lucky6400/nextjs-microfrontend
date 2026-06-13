const { createRemoteConfig } = require("../../scripts/mf-config");

const exposes = {
  "./AboutPage": "./components/AboutPage",
  "./ContactPage": "./components/ContactPage",
  "./FaqPage": "./components/FaqPage",
  "./HelpCenterPage": "./components/HelpCenterPage",
  "./ShippingPolicyPage": "./components/ShippingPolicyPage",
  "./ReturnsPolicyPage": "./components/ReturnsPolicyPage",
  "./PrivacyPolicyPage": "./components/PrivacyPolicyPage",
  "./TermsPage": "./components/TermsPage",
  "./StoreLocatorPage": "./components/StoreLocatorPage",
  "./StoreDetailPage": "./components/StoreDetailPage",
  "./NewsletterPage": "./components/NewsletterPage",
  "./SupportChatWidget": "./components/SupportChatWidget",
};

/** @type {import('next').NextConfig} */
module.exports = createRemoteConfig("content", exposes);
