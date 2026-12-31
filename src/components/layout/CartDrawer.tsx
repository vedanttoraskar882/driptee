import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '@/context/CartContext';
import { BRAND, buildWhatsAppUrl, formatINR } from '@/config/brand';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotalInr,
    shippingInr,
    totalInr,
    amountToFreeShippingInr,
  } = useCart();

  const progressPct = Math.min(
    100,
    Math.round((subtotalInr / (BRAND.shipping.freeThresholdInr + 1)) * 100)
  );

  const waSummary =
    items.length > 0
      ? buildWhatsAppUrl(
          `Hi driPtee Studio! I'd like to enquire/order these pieces from my bag:\n${items
            .map(
              (i) =>
                `• ${i.title} (${i.variantTitle}) × ${i.quantity} = ${formatINR(i.priceInr * i.quantity)}`
            )
            .join('\n')}\nSubtotal: ${formatINR(subtotalInr)}`
        )
      : buildWhatsAppUrl('Hi driPtee Studio!');

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/45 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-[var(--color-cream)] shadow-[var(--shadow-drawer)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--color-pink)]" />
                <h2 className="font-display text-xl font-medium">Your Bag</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-pink)] hover:text-[var(--color-pink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping progress */}
            {items.length > 0 && (
              <div className="border-b border-[var(--color-border)] bg-[var(--color-peach-tint)] px-6 py-3">
                <p className="text-xs font-medium text-[var(--color-charcoal)]">
                  {amountToFreeShippingInr === 0 ? (
                    <>
                      Yay! You unlocked{' '}
                      <span className="font-semibold text-[var(--color-pink)]">
                        free prepaid shipping
                      </span>
                      .
                    </>
                  ) : (
                    <>
                      Add{' '}
                      <span className="font-semibold text-[var(--color-pink)]">
                        {formatINR(amountToFreeShippingInr)}
                      </span>{' '}
                      more for free prepaid shipping (above ₹1,999).
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-peach)]/55">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="h-full rounded-full bg-[var(--color-pink)]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-peach-light)] text-[var(--color-pink)]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display text-xl font-medium">Your bag is empty</p>
                  <p className="mt-2 max-w-[26ch] text-sm text-[var(--color-ink-muted)]">
                    Explore handcrafted linens, cushions, resin platters &amp; cozy lighting.
                  </p>
                  <Link
                    to="/collections/all"
                    onClick={closeDrawer}
                    className="dt-btn dt-btn-primary mt-6"
                  >
                    Shop All Pieces
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
                    >
                      <Link
                        to={`/products/${item.handle}`}
                        onClick={closeDrawer}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-cream-warm)]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/products/${item.handle}`}
                              onClick={closeDrawer}
                              className="font-display text-[15px] font-medium text-[var(--color-charcoal)] hover:text-[var(--color-pink)]"
                            >
                              {item.title}
                            </Link>
                            <p className="text-xs text-[var(--color-ink-subtle)]">
                              {item.variantTitle}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1 text-[var(--color-ink-subtle)] transition-colors hover:text-[var(--color-orange)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[var(--color-border)]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[var(--color-charcoal)] hover:text-[var(--color-pink)]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[var(--color-charcoal)] hover:text-[var(--color-pink)]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold">
                            {formatINR(item.priceInr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[var(--color-ink-muted)]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[var(--color-charcoal)]">
                      {formatINR(subtotalInr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--color-ink-muted)]">
                    <span>Prepaid Shipping</span>
                    <span className="font-medium text-[var(--color-charcoal)]">
                      {shippingInr === 0 ? 'FREE' : formatINR(shippingInr)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--color-border)] pt-2 text-base font-semibold">
                    <span>Estimated Total</span>
                    <span>{formatINR(totalInr)}</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-[var(--color-ink-subtle)]">
                  Extra 5% off applies on UPI/Card prepaid orders at Shopify Checkout.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="dt-btn dt-btn-primary w-full"
                  >
                    Review Bag &amp; Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={waSummary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-btn dt-btn-outline w-full text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--color-pink)]" />
                    Order / Enquire on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
