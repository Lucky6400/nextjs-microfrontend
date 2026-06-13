import { PolicyLayout } from "@/components/PolicyLayout";

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms of Service" updated="June 1, 2025">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of the Meridian website, mobile
        applications, and retail services. By accessing or using our services, you agree to be bound by
        these Terms.
      </p>
      <h2>Account Registration</h2>
      <p>
        You must provide accurate and complete information when creating an account. You are responsible for
        maintaining the confidentiality of your login credentials and for all activity under your account.
        Notify us immediately if you suspect unauthorized access.
      </p>
      <h2>Orders and Pricing</h2>
      <p>
        All prices are listed in U.S. dollars and are subject to change without notice. We reserve the
        right to cancel orders placed at incorrect prices due to typographical errors. An order confirmation
        email does not constitute acceptance; acceptance occurs when we ship the order.
      </p>
      <h2>Product Descriptions</h2>
      <p>
        We strive to display product colors and details accurately, but we cannot guarantee that your
        monitor&apos;s display will precisely reflect the actual product. If a product is materially
        different from its description, you may return it under our Returns Policy.
      </p>
      <h2>Intellectual Property</h2>
      <p>
        All content on the Meridian platform—including text, graphics, logos, and product photography—is
        owned by Meridian or its licensors and protected by copyright and trademark laws. You may not
        reproduce, distribute, or create derivative works without our written permission.
      </p>
      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, Meridian shall not be liable for indirect, incidental, or
        consequential damages arising from your use of our services. Our total liability for any claim
        related to a purchase is limited to the amount you paid for that purchase.
      </p>
      <h2>Governing Law</h2>
      <p>
        These Terms are governed by the laws of the State of Washington, without regard to conflict of law
        principles. Disputes shall be resolved in the state or federal courts located in King County,
        Washington.
      </p>
    </PolicyLayout>
  );
}
