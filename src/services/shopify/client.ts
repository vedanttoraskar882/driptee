/**
 * Shared Shopify Storefront API Configuration & Integration Layer.
 *
 * IMPORTANT:
 * - Only uses PUBLIC Storefront API credentials (VITE_SHOPIFY_STORE_DOMAIN &
 *   VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN). Never put Admin API keys here.
 * - When credentials are not yet configured, clearly flags development mode and
 *   uses the supplied driPtee Studio catalogue data.
 * - Razorpay payment processing is handled strictly inside Shopify's hosted
 *   Checkout (configured in Shopify Payments Admin). No fake payment pages exist.
 */

export const SHOPIFY_CONFIG = {
  domain: (import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string | undefined)?.trim() || '',
  storefrontToken:
    (import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN as string | undefined)?.trim() || '',
  apiVersion: (import.meta.env.VITE_SHOPIFY_API_VERSION as string | undefined)?.trim() || '2025-01',
};

export const isShopifyConfigured = Boolean(
  SHOPIFY_CONFIG.domain && SHOPIFY_CONFIG.storefrontToken
);

export function getStorefrontEndpoint(): string {
  const cleanDomain = SHOPIFY_CONFIG.domain.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  return `https://${cleanDomain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`;
}

export interface ShopifyGraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  if (!isShopifyConfigured) {
    throw new Error(
      'Shopify Storefront API is not configured. Running in local development catalogue mode.'
    );
  }

  const res = await fetch(getStorefrontEndpoint(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_CONFIG.storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`Shopify Storefront request failed (${res.status}).`);
  }

  const payload = (await res.json()) as ShopifyGraphQLResponse<T>;
  if (payload.errors && payload.errors.length > 0) {
    throw new Error(payload.errors[0].message);
  }
  if (!payload.data) {
    throw new Error('Empty response received from Shopify Storefront API.');
  }
  return payload.data;
}
