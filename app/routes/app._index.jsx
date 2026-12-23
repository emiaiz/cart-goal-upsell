import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate, PRO_PLAN } from "../shopify.server";

const APP_HANDLE = "cart-goal-upsell";
const APP_EMBED_HANDLE = "fsu-embed";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const loader = async ({ request }) => {
  const { billing, session, redirect } = await authenticate.admin(request);

  // eslint-disable-next-line no-undef
  const isTest = process.env.NODE_ENV !== "production" || process.env.SHOPIFY_BILLING_TEST === "true";

  const shopHandle = session.shop.replace(/\.myshopify\.com$/i, "");
  // eslint-disable-next-line no-undef
  const apiKey = process.env.SHOPIFY_API_KEY || "";

  const pricingPlansUrl = `https://admin.shopify.com/store/${shopHandle}/charges/${APP_HANDLE}/pricing_plans`;

  const themeEditorUrl = apiKey
    ? `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps&activateAppId=${encodeURIComponent(apiKey)}/${APP_EMBED_HANDLE}`
    : `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps`;

  // Check active subscription (compatible with Shopify Managed App Pricing)
  const billingCheck = await billing.check({ isTest });

  if (!billingCheck.hasActivePayment) {
    return redirect(pricingPlansUrl, { target: "_top" });
  }

  const subscription =
    billingCheck.appSubscriptions.find((sub) => sub.name === PRO_PLAN) ||
    billingCheck.appSubscriptions[0] ||
    null;

  let isTrial = false;
  let trialDaysRemaining = 0;

  if (subscription?.trialDays > 0 && subscription.createdAt) {
    const trialEndMs =
      new Date(subscription.createdAt).getTime() +
      subscription.trialDays * MS_PER_DAY;

    if (Date.now() < trialEndMs) {
      isTrial = true;
      trialDaysRemaining = Math.max(
        1,
        Math.ceil((trialEndMs - Date.now()) / MS_PER_DAY),
      );
    }
  }

  return {
    planName: subscription?.name || PRO_PLAN,
    isTrial,
    trialDaysRemaining,
    statusLabel: isTrial ? "Prueba gratis" : "Activo",
    themeEditorUrl,
    pricingPlansUrl,
  };
};

export default function Index() {
  const {
    planName,
    isTrial,
    trialDaysRemaining,
    statusLabel,
    themeEditorUrl,
    pricingPlansUrl,
  } = useLoaderData();

  return (
    <s-page heading="Free Shipping Bar & Upsell">
      <s-section heading="Estado de la suscripción">
        <s-stack direction="block" gap="base">
          <s-stack direction="inline" gap="small" alignItems="center">
            <s-heading>{planName}</s-heading>
            <s-badge tone={isTrial ? "info" : "success"}>{statusLabel}</s-badge>
          </s-stack>

          <s-paragraph>
            {isTrial
              ? `Estás en tu período de prueba gratis (${trialDaysRemaining} ${
                  trialDaysRemaining === 1 ? "día restante" : "días restantes"
                }). Después se cobrarán $4.99 USD cada 30 días.`
              : "Tu suscripción mensual de $4.99 USD cada 30 días está activa."}
          </s-paragraph>

          <s-stack direction="inline" gap="base">
            <s-button href={pricingPlansUrl} target="_top">
              Gestionar plan
            </s-button>
          </s-stack>
        </s-stack>
      </s-section>

      <s-section heading="Activar en tu tienda">
        <s-stack direction="block" gap="base">
          <s-paragraph>
            Abre el editor de temas directamente en la sección de App embeds con
            el widget preactivado. Solo configura tu meta de envío gratis, elige
            tus productos de upsell y haz clic en Guardar.
          </s-paragraph>

          <s-stack direction="inline" gap="base">
            <s-button
              variant="primary"
              href={themeEditorUrl}
              target="_blank"
            >
              Activar en el editor de temas
            </s-button>
          </s-stack>
        </s-stack>
      </s-section>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
