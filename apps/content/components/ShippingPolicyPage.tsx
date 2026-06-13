import { PolicyLayout } from "@/components/PolicyLayout";

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout title="Shipping Policy" updated="June 1, 2025">
      <p>
        Meridian ships to all 50 U.S. states, Washington D.C., and select international destinations. This
        policy explains our shipping methods, delivery timelines, and what to expect when your order is on
        its way.
      </p>
      <h2>Processing Time</h2>
      <p>
        Orders are typically processed within one to two business days. During peak seasons—such as Black
        Friday, holiday sales, and new collection launches—processing may extend to three business days. You
        will receive an email when your order ships with tracking information.
      </p>
      <h2>Domestic Shipping Options</h2>
      <p>
        Standard shipping (5–7 business days) is complimentary on orders over $75 within the continental
        United States. Expedited shipping (2–3 business days) and overnight delivery are available at checkout
        for an additional fee. Alaska, Hawaii, and U.S. territories receive USPS or FedEx service with
        estimated delivery of 7–14 business days.
      </p>
      <h2>Order Tracking</h2>
      <p>
        Once your package ships, a tracking number is sent to the email address on your order. You may also
        track your order using the Order Tracking page on our website. Tracking updates may take up to 24
        hours to appear after the shipping label is created.
      </p>
      <h2>Shipping Restrictions</h2>
      <p>
        Oversized furniture and certain hazmat-regulated items ship via freight carriers with scheduled
        delivery windows. PO boxes accept USPS shipments only. We cannot ship to freight forwarders or
        reshipping services due to fraud prevention policies.
      </p>
      <h2>Lost or Delayed Packages</h2>
      <p>
        If your tracking shows no movement for five or more business days, contact our support team with
        your order ID. We will open a carrier investigation and, if the package is confirmed lost, send a
        replacement or issue a full refund at no additional cost to you.
      </p>
    </PolicyLayout>
  );
}
