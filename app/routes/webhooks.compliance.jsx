import { authenticate } from "../shopify.server";
import db from "../db.server";

export const action = async ({ request }) => {
  // Validates X-Shopify-Hmac-Sha256 and automatically responds with 401 on invalid signatures
  const { shop, topic } = await authenticate.webhook(request);

  if (topic === "SHOP_REDACT") {
    await db.session.deleteMany({ where: { shop } });
  }

  // CUSTOMERS_DATA_REQUEST and CUSTOMERS_REDACT:
  // This app does not store any customer personal data (PII).
  return new Response(null, { status: 200 });
};
