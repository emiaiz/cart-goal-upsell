export const meta = () => [
  { title: "Privacy Policy — CartGoal: Free Shipping & Upsell" },
  {
    name: "description",
    content:
      "Privacy Policy for CartGoal: Free Shipping & Upsell Shopify App.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main
      style={{
        maxWidth: "720px",
        margin: "48px auto",
        padding: "0 20px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: "#111827",
        lineHeight: 1.65,
      }}
    >
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        Privacy Policy
      </h1>
      <p style={{ color: "#6b7280", marginTop: 0, marginBottom: "32px" }}>
        Last updated: December 23, 2026
      </p>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          1. Overview
        </h2>
        <p>
          <strong>CartGoal: Free Shipping &amp; Upsell</strong> (&ldquo;the
          App&rdquo;) provides a lightweight Free Shipping Progress Bar and
          1-Click Upsell widget for Shopify Online Store 2.0 themes via a native
          Theme App Extension. Protecting merchant and shopper privacy is core
          to our architecture.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          2. Shopper Personal Data (Zero Collection)
        </h2>
        <p>
          The App <strong>does not collect, store, process, or sell any personal
          data (PII) of your store&apos;s shoppers or customers</strong>. All
          cart progress calculations and 1-click upsell interactions run
          directly in the shopper&apos;s browser using Shopify&apos;s native
          storefront AJAX Cart API (<code>/cart.js</code> and{" "}
          <code>/cart/add.js</code>). No customer names, email addresses,
          shipping addresses, payment details, IP addresses, or behavioral
          tracking cookies are sent to or stored on our servers.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          3. Merchant Data We Store
        </h2>
        <p>
          To authenticate the App inside Shopify Admin and verify your
          subscription status via the Shopify Billing API, we store only the
          minimal Shopify OAuth session data required by Shopify (such as your{" "}
          <code>*.myshopify.com</code> domain and encrypted session token). We
          request zero unnecessary Admin API scopes and never modify your theme
          code files.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          4. Data Retention &amp; GDPR Compliance
        </h2>
        <p>
          When you uninstall the App, Shopify sends an{" "}
          <code>app/uninstalled</code> webhook and we automatically delete your
          store&apos;s session records from our database. We also subscribe to
          Shopify&apos;s mandatory GDPR compliance webhooks (
          <code>customers/data_request</code>, <code>customers/redact</code>,
          and <code>shop/redact</code>) to ensure full data erasure within
          Shopify&apos;s required timeframes.
        </p>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          5. Third-Party Sharing
        </h2>
        <p>
          We do not sell, rent, or share merchant or shopper data with third
          parties, advertisers, or analytics brokers.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
          6. Contact Us
        </h2>
        <p>
          If you have any questions about this Privacy Policy or want to request
          deletion of your store session data, contact us at{" "}
          <a href="mailto:emiaiz2210@gmail.com" style={{ color: "#111827" }}>
            emiaiz2210@gmail.com
          </a>
          .
        </p>
      </section>
    </main>
  );
}
