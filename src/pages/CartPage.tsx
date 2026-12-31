import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { BRAND, buildWhatsAppUrl, formatINR } from '@/config/brand';
import { createShopifyCheckout } from '@/services/shopify/checkout';
import { isShopifyConfigured } from '@/services/shopify/client';
import { HeadlineReveal, PageTransition } from '@/components/motion/MotionPrimitives';

export function CartPage() {
  const { items, subtotalInr, shippingInr, totalInr, updateQuantity, removeItem } = useCart();
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const handleCheckout = async () => {
    setCheckoutBusy(true);
    setCheckoutNotice(null);
    try {
      const result = await createShopifyCheckout(items);
      if (result.mode === 'shopify' && result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
        return;
      }
      setCheckoutNotice(
        result.message || 'Shopify Checkout is not yet configured in this environment.'
      );
    } catch (err) {
      setCheckoutNotice(
        err instanceof Error ? err.message : 'Unable to initiate Shopify checkout right now.'
      );
    } finally {
      setCheckoutBusy(false);
    }
  };

  const waOrderUrl = buildWhatsAppUrl(
    `Hi driPtee Studio! I'd like to confirm this order from my bag:\n${items
      .map(
        (i) =>
          `• ${i.title} (${i.variantTitle}) × ${i.quantity} = ${formatINR(i.priceInr * i.quantity)}`
      )
      .join('\n')}\nSubtotal: ${formatINR(subtotalInr)}\nShipping: ${shippingInr === 0 ? 'FREE' : formatINR(shippingInr)}\nEstimated Total: ${formatINR(totalInr)}`
  );

  return (
    <PageTransition>
      <section className="dt-section">
        <div className="dt-container">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
            <div>
              <span className="dt-eyebrow">Shopping Bag</span>
              <HeadlineReveal
                text="Your Cart"
                className="mt-2 font-display text-[length:var(--text-4xl)] font-medium"
              />
            </div>
            <Link
              to="/collections/all"
              className="text-sm font-medium text-[var(--color-pink)] underline underline-offset-4"
            >
              Continue Shopping
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-peach-light)] text-[var(--color-pink)]">
                <ShoppingBag className="h-9 w-9" />
              </div>
              <h2 className="font-display text-2xl font-medium">Your bag is empty</h2>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                Looks like you haven&apos;t added any handcrafted pieces yet.
              </p>
              <Link to="/collections/all" className="dt-btn dt-btn-primary mt-6">
                Shop New Arrivals
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center sm:p-5"
                    >
                      <Link
                        to={`/products/${item.handle}`}
                        className="h-28 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-cream-warm)]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <Link
                            to={`/products/${item.handle}`}
                            className="font-display text-xl font-medium text-[var(--color-charcoal)] hover:text-[var(--color-pink)]"
                          >
                            {item.title}
                          </Link>
                          <p className="mt-0.5 text-sm text-[var(--color-ink-subtle)]">
                            Variant: {item.variantTitle}
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">
                            {formatINR(item.priceInr)} each
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-6 sm:justify-end">
                          <div className="inline-flex items-center rounded-full border border-[var(--color-border-strong)]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-3 py-2 hover:text-[var(--color-pink)]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[28px] text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-3 py-2 hover:text-[var(--color-pink)]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="min-w-[78px] text-right text-base font-semibold">
                            {formatINR(item.priceInr * item.quantity)}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1.5 text-[var(--color-ink-subtle)] hover:text-[var(--color-orange)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4">
                <div className="sticky top-28 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-peach-tint)] p-6 sm:p-7">
                  <h2 className="font-display text-2xl font-medium">Order Summary</h2>
                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex justify-between text-[var(--color-ink-muted)]">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[var(--color-charcoal)]">
                        {formatINR(subtotalInr)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[var(--color-ink-muted)]">
                      <span>Prepaid Shipping</span>
                      <span className="font-semibold text-[var(--color-charcoal)]">
                        {shippingInr === 0 ? 'FREE' : formatINR(shippingInr)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[var(--color-border-strong)] pt-3 text-lg font-semibold">
                      <span>Total</span>
                      <span>{formatINR(totalInr)}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    Free shipping on prepaid orders above {formatINR(BRAND.shipping.freeThresholdInr)}.
                    Extra 5% off applies on UPI / Card prepaid orders via Shopify Checkout.
                  </p>

                  {!isShopifyConfigured && (
                    <div className="mt-4 rounded-xl bg-[var(--color-yellow-soft)] p-3.5 text-xs leading-relaxed text-[var(--color-charcoal)]">
                      <strong>Development Mode:</strong> Shopify Storefront API credentials are not
                      connected yet. No fake payment is simulated — live payment will run through
                      Shopify Checkout (Razorpay).
                    </div>
                  )}

                  {checkoutNotice && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--color-pink)]/30 bg-white p-3.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-pink)]" />
                      <span>{checkoutNotice}</span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-3">
                    <button
                      type="button"
                      disabled={checkoutBusy}
                      onClick={handleCheckout}
                      className="dt-btn dt-btn-primary w-full disabled:opacity-60"
                    >
                      <Lock className="h-4 w-4" />
                      {checkoutBusy ? 'Connecting to Shopify…' : 'Proceed to Shopify Checkout'}
                    </button>
                    <a
                      href={waOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dt-btn dt-btn-outline w-full text-xs"
                    >
                      <MessageCircle className="h-4 w-4 text-[var(--color-pink)]" />
                      Send Bag to WhatsApp Studio
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
