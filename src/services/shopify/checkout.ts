import { isShopifyConfigured, shopifyFetch } from './client';
import { CART_CREATE_MUTATION } from './queries';
import type { CartItem } from '@/types/catalog';

interface CartCreateResult {
  cartCreate: {
    cart: {
      id: string;
      checkoutUrl: string;
      totalQuantity: number;
    } | null;
    userErrors: Array<{ field: string[] | null; message: string }>;
  };
}

export interface CheckoutHandoffResult {
  mode: 'shopify' | 'unconfigured';
  checkoutUrl?: string;
  message?: string;
}

/**
 * Prepares a real Shopify Cart Checkout handoff (supporting Razorpay via Shopify Payments).
 * Never simulates payment or creates a fake checkout confirmation.
 */
export async function createShopifyCheckout(items: CartItem[]): Promise<CheckoutHandoffResult> {
  if (!isShopifyConfigured) {
    return {
      mode: 'unconfigured',
      message:
        'Shopify Storefront API credentials are not configured yet. Once connected, this button redirects directly to Shopify Checkout (with Razorpay UPI/Card payments). In the meantime, you can send your bag directly to driPtee Studio on WhatsApp to confirm your order.',
    };
  }

  const lines = items
    .filter((item) => Boolean(item.shopifyVariantId))
    .map((item) => ({
      merchandiseId: item.shopifyVariantId!,
      quantity: item.quantity,
    }));

  if (lines.length === 0) {
    return {
      mode: 'unconfigured',
      message:
        'These catalogue items are not yet linked to live Shopify variant IDs. Connect your Shopify catalogue or enquire via WhatsApp.',
    };
  }

  const data = await shopifyFetch<CartCreateResult>(CART_CREATE_MUTATION, { lines });
  const errors = data.cartCreate.userErrors;
  if (errors.length > 0) {
    throw new Error(errors[0].message);
  }
  const checkoutUrl = data.cartCreate.cart?.checkoutUrl;
  if (!checkoutUrl) {
    throw new Error('Could not generate Shopify checkout URL.');
  }

  return {
    mode: 'shopify',
    checkoutUrl,
  };
}
