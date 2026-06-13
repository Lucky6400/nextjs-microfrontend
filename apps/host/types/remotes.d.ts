declare module "shop/HomePage" {
  import type { ComponentType } from "react";
  const HomePage: ComponentType;
  export default HomePage;
}

declare module "shop/ProductsPage" {
  import type { ComponentType } from "react";
  const ProductsPage: ComponentType;
  export default ProductsPage;
}

declare module "shop/ProductDetailPage" {
  import type { ComponentType } from "react";
  const ProductDetailPage: ComponentType<{ slug: string }>;
  export default ProductDetailPage;
}

declare module "shop/CategoriesPage" {
  import type { ComponentType } from "react";
  const CategoriesPage: ComponentType;
  export default CategoriesPage;
}

declare module "shop/CategoryProductsPage" {
  import type { ComponentType } from "react";
  const CategoryProductsPage: ComponentType<{ slug: string }>;
  export default CategoryProductsPage;
}

declare module "shop/SearchPage" {
  import type { ComponentType } from "react";
  const SearchPage: ComponentType<{ query: string }>;
  export default SearchPage;
}

declare module "shop/DealsPage" {
  import type { ComponentType } from "react";
  const DealsPage: ComponentType;
  export default DealsPage;
}

declare module "shop/ComparePage" {
  import type { ComponentType } from "react";
  const ComparePage: ComponentType;
  export default ComparePage;
}

declare module "shop/ProductCard" {
  import type { ComponentType } from "react";
  import type { Product } from "@repo/types";
  const ProductCard: ComponentType<{ product: Product }>;
  export default ProductCard;
}

declare module "shop/SearchAutocomplete" {
  import type { ComponentType } from "react";
  import type { Product } from "@repo/types";
  const SearchAutocomplete: ComponentType<{
    placeholder?: string;
    onSelect?: (product: Product) => void;
  }>;
  export default SearchAutocomplete;
}

declare module "cart/MiniCart" {
  import type { ComponentType } from "react";
  const MiniCart: ComponentType;
  export default MiniCart;
}

declare module "cart/CartPage" {
  import type { ComponentType } from "react";
  const CartPage: ComponentType;
  export default CartPage;
}

declare module "cart/PromoCodeInput" {
  import type { ComponentType } from "react";
  import type { PromoCode } from "@repo/types";
  const PromoCodeInput: ComponentType<{
    subtotal?: number;
    onApplied?: (promo: PromoCode | null) => void;
    className?: string;
  }>;
  export default PromoCodeInput;
}

declare module "checkout/GuestCheckoutGate" {
  import type { ComponentType } from "react";
  const GuestCheckoutGate: ComponentType;
  export default GuestCheckoutGate;
}

declare module "checkout/ShippingPage" {
  import type { ComponentType } from "react";
  const ShippingPage: ComponentType;
  export default ShippingPage;
}

declare module "checkout/ReviewPage" {
  import type { ComponentType } from "react";
  const ReviewPage: ComponentType;
  export default ReviewPage;
}

declare module "checkout/PaymentPage" {
  import type { ComponentType } from "react";
  const PaymentPage: ComponentType;
  export default PaymentPage;
}

declare module "checkout/PaymentSuccessPage" {
  import type { ComponentType } from "react";
  const PaymentSuccessPage: ComponentType<{ orderId?: string }>;
  export default PaymentSuccessPage;
}

declare module "checkout/OrderReceiptPage" {
  import type { ComponentType } from "react";
  const OrderReceiptPage: ComponentType<{ orderId: string }>;
  export default OrderReceiptPage;
}

declare module "account/LoginPage" {
  import type { ComponentType } from "react";
  const LoginPage: ComponentType<{ onSuccess?: () => void }>;
  export default LoginPage;
}

declare module "account/RegisterPage" {
  import type { ComponentType } from "react";
  const RegisterPage: ComponentType<{ onSuccess?: () => void }>;
  export default RegisterPage;
}

declare module "account/AccountDashboard" {
  import type { ComponentType } from "react";
  const AccountDashboard: ComponentType;
  export default AccountDashboard;
}

declare module "account/AddressesPage" {
  import type { ComponentType } from "react";
  const AddressesPage: ComponentType;
  export default AddressesPage;
}

declare module "account/PaymentMethodsPage" {
  import type { ComponentType } from "react";
  const PaymentMethodsPage: ComponentType;
  export default PaymentMethodsPage;
}

declare module "account/WishlistPage" {
  import type { ComponentType } from "react";
  const WishlistPage: ComponentType;
  export default WishlistPage;
}

declare module "account/SettingsPage" {
  import type { ComponentType } from "react";
  const SettingsPage: ComponentType;
  export default SettingsPage;
}

declare module "orders/OrdersPage" {
  import type { ComponentType } from "react";
  const OrdersPage: ComponentType;
  export default OrdersPage;
}

declare module "orders/OrderDetailPage" {
  import type { ComponentType } from "react";
  const OrderDetailPage: ComponentType<{ orderId: string }>;
  export default OrderDetailPage;
}

declare module "orders/OrderTrackingPage" {
  import type { ComponentType } from "react";
  const OrderTrackingPage: ComponentType<{ orderId?: string }>;
  export default OrderTrackingPage;
}

declare module "orders/ReturnsPage" {
  import type { ComponentType } from "react";
  const ReturnsPage: ComponentType;
  export default ReturnsPage;
}

declare module "orders/ReturnDetailPage" {
  import type { ComponentType } from "react";
  const ReturnDetailPage: ComponentType<{ returnId: string }>;
  export default ReturnDetailPage;
}

declare module "orders/NewReturnPage" {
  import type { ComponentType } from "react";
  const NewReturnPage: ComponentType<{ orderId?: string }>;
  export default NewReturnPage;
}

declare module "reviews/ReviewList" {
  import type { ComponentType } from "react";
  import type { Review } from "@repo/types";
  const ReviewList: ComponentType<{ reviews: Review[] }>;
  export default ReviewList;
}

declare module "reviews/ReviewForm" {
  import type { ComponentType } from "react";
  const ReviewForm: ComponentType<{
    productId: string;
    onSubmitted?: () => void;
  }>;
  export default ReviewForm;
}

declare module "reviews/ReviewSummary" {
  import type { ComponentType } from "react";
  import type { Review } from "@repo/types";
  const ReviewSummary: ComponentType<{ reviews: Review[] }>;
  export default ReviewSummary;
}

declare module "reviews/ProductReviewsSection" {
  import type { ComponentType } from "react";
  const ProductReviewsSection: ComponentType<{ productId: string }>;
  export default ProductReviewsSection;
}

declare module "reviews/RatingStars" {
  import type { ComponentType } from "react";
  const RatingStars: ComponentType<{
    rating: number;
    max?: number;
    size?: "sm" | "md" | "lg";
    showValue?: boolean;
  }>;
  export default RatingStars;
}

declare module "content/AboutPage" {
  import type { ComponentType } from "react";
  const AboutPage: ComponentType;
  export default AboutPage;
}

declare module "content/ContactPage" {
  import type { ComponentType } from "react";
  const ContactPage: ComponentType;
  export default ContactPage;
}

declare module "content/FaqPage" {
  import type { ComponentType } from "react";
  const FaqPage: ComponentType;
  export default FaqPage;
}

declare module "content/HelpCenterPage" {
  import type { ComponentType } from "react";
  const HelpCenterPage: ComponentType;
  export default HelpCenterPage;
}

declare module "content/ShippingPolicyPage" {
  import type { ComponentType } from "react";
  const ShippingPolicyPage: ComponentType;
  export default ShippingPolicyPage;
}

declare module "content/ReturnsPolicyPage" {
  import type { ComponentType } from "react";
  const ReturnsPolicyPage: ComponentType;
  export default ReturnsPolicyPage;
}

declare module "content/PrivacyPolicyPage" {
  import type { ComponentType } from "react";
  const PrivacyPolicyPage: ComponentType;
  export default PrivacyPolicyPage;
}

declare module "content/TermsPage" {
  import type { ComponentType } from "react";
  const TermsPage: ComponentType;
  export default TermsPage;
}

declare module "content/StoreLocatorPage" {
  import type { ComponentType } from "react";
  const StoreLocatorPage: ComponentType;
  export default StoreLocatorPage;
}

declare module "content/StoreDetailPage" {
  import type { ComponentType } from "react";
  const StoreDetailPage: ComponentType<{
    storeId?: string;
    storeSlug?: string;
  }>;
  export default StoreDetailPage;
}

declare module "content/NewsletterPage" {
  import type { ComponentType } from "react";
  const NewsletterPage: ComponentType;
  export default NewsletterPage;
}

declare module "content/SupportChatWidget" {
  import type { ComponentType } from "react";
  const SupportChatWidget: ComponentType;
  export default SupportChatWidget;
}
