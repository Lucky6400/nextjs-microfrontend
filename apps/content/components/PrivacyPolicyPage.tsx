import { PolicyLayout } from "@/components/PolicyLayout";

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy Policy" updated="June 1, 2025">
      <p>
        Meridian (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy and is
        committed to protecting the personal information you share with us. This policy describes what data
        we collect, how we use it, and the choices available to you.
      </p>
      <h2>Information We Collect</h2>
      <p>
        We collect information you provide directly, such as your name, email address, shipping address,
        phone number, and payment details when you create an account or place an order. We also collect
        usage data automatically, including IP address, browser type, pages visited, and referring URLs
        through cookies and similar technologies.
      </p>
      <h2>How We Use Your Information</h2>
      <p>
        Your information is used to process orders, provide customer support, personalize your shopping
        experience, send transactional emails (order confirmations, shipping updates), and—with your
        consent—marketing communications. We do not sell your personal information to third parties.
      </p>
      <h2>Data Sharing</h2>
      <p>
        We share data with service providers who assist with payment processing, shipping, analytics, and
        email delivery. These partners are contractually obligated to protect your data and use it only for
        the services they provide to us. We may disclose information when required by law or to protect our
        rights and safety.
      </p>
      <h2>Your Rights</h2>
      <p>
        Depending on your location, you may have the right to access, correct, delete, or export your
        personal data. California residents have additional rights under the CCPA. To exercise these
        rights, email privacy@meridian.com. We will verify your identity before fulfilling requests.
      </p>
      <h2>Data Security</h2>
      <p>
        We implement industry-standard security measures including TLS encryption for data in transit and
        access controls for data at rest. Payment card data is processed by PCI-DSS compliant providers; we
        do not store full card numbers on our servers.
      </p>
      <h2>Contact Us</h2>
      <p>
        For privacy-related questions, contact our Data Protection Officer at privacy@meridian.com or
        write to Meridian Privacy, 400 Pike Street, Seattle, WA 98101.
      </p>
    </PolicyLayout>
  );
}
