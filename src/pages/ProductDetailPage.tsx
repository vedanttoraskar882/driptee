import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { getProductByHandle, PRODUCTS } from '@/data/catalog';
import { CARE_INSTRUCTIONS, PRODUCT_SHIPPING_SNIPPET } from '@/data/policies';
import { buildWhatsAppUrl, formatINR } from '@/config/brand';
import { useCart } from '@/context/CartContext';
import { ProductCard } from '@/components/ui/ProductCard';
import { TrustStrip } from '@/components/ui/TrustStrip';
import { PageTransition, StaggerRevealGrid } from '@/components/motion/MotionPrimitives';

export function ProductDetailPage() {
  const { handle = '' } = useParams<{ handle: string }>();
  const product = getProductByHandle(handle);
  const { addItem } = useCart();

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'shipping' | 'care' | 'details' | null>(
    'shipping'
  );

  useEffect(() => {
    setActiveImgIdx(0);
    setQuantity(1);
    setSelectedVariantId(product?.variants[0]?.id ?? '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [handle, product]);

  if (!product) {
    return (
      <PageTransition>
        <section className="dt-section text-center">
          <div className="dt-container-narrow py-12">
            <h1 className="font-display text-3xl font-medium">Product not found</h1>
            <Link to="/collections/all" className="dt-btn dt-btn-primary mt-6">
              Back to Shop All
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const activeImage = product.images[activeImgIdx] ?? product.images[0];
  const careGuide = CARE_INSTRUCTIONS[product.careGroup];
  const canAdd =
    Boolean(activeVariant) && activeVariant.available && activeVariant.priceInr !== null;

  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.collection === product.collection) - Number(a.collection === product.collection))
    .slice(0, 4);

  const waUrl = buildWhatsAppUrl(
    `Hi driPtee Studio! I'd like to enquire about "${product.title}"${
      activeVariant ? ` (${activeVariant.title})` : ''
    }.`
  );

  return (
    <PageTransition>
      <div className="dt-container pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-ink-subtle)]">
          <Link to="/" className="hover:text-[var(--color-pink)]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/collections/${product.collection}`} className="hover:text-[var(--color-pink)]">
            {product.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-[var(--color-charcoal)]">{product.title}</span>
        </nav>
      </div>

      <section className="dt-container pt-4 pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-cream-warm)]">
              {activeImage && (
                <motion.img
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              )}
              {activeImage?.annotated && (
                <span className="absolute bottom-4 left-4 rounded-full bg-[var(--color-charcoal)]/85 px-3 py-1 text-[11px] font-medium text-white">
                  Studio Set Guide
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6">
                {product.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.title}`}
                    className={`aspect-square overflow-hidden rounded-[var(--radius-sm)] border-2 transition-all ${
                      idx === activeImgIdx
                        ? 'border-[var(--color-pink)] shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="dt-eyebrow">{product.categoryLabel}</span>
              <h1 className="mt-2 font-display text-[length:var(--text-3xl)] font-medium text-[var(--color-charcoal)]">
                {product.title}
              </h1>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{product.subtitle}</p>

              {/* Price */}
              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                {activeVariant?.priceInr != null ? (
                  <p className="text-2xl font-semibold text-[var(--color-charcoal)]">
                    {formatINR(activeVariant.priceInr)}
                  </p>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-[var(--color-yellow-soft)] px-3.5 py-1 text-sm font-semibold text-[#9e6900]">
                    Price Pending — Enquire on WhatsApp
                  </span>
                )}
                {product.stockQuantity !== null && (
                  <span className="text-xs font-medium text-[var(--color-ink-subtle)]">
                    {product.stockQuantity} in catalogue stock
                  </span>
                )}
              </div>

              {(product.priceNote || activeVariant?.note) && (
                <p className="mt-2 text-xs text-[var(--color-orange)]">
                  {activeVariant?.note || product.priceNote}
                </p>
              )}

              {/* Description */}
              <div className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {product.descriptionParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {/* Variant Selector */}
              {product.variants.length > 1 && (
                <div className="mt-7">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-charcoal)] uppercase">
                    Select Option
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const isSelected = variant.id === activeVariant?.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                            isSelected
                              ? 'border-[var(--color-pink)] bg-[var(--color-pink)] text-white'
                              : 'border-[var(--color-border-strong)] bg-white text-[var(--color-charcoal)] hover:border-[var(--color-pink)]'
                          }`}
                        >
                          {variant.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {canAdd && (
                  <div className="inline-flex h-12 items-center rounded-full border border-[var(--color-border-strong)] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-4 hover:text-[var(--color-pink)]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[28px] text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="Increase quantity"
                      className="px-4 hover:text-[var(--color-pink)]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {canAdd ? (
                  <button
                    type="button"
                    onClick={() => addItem(product, activeVariant, quantity)}
                    className="dt-btn dt-btn-primary h-12 flex-1"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag — {formatINR(activeVariant.priceInr! * quantity)}
                  </button>
                ) : (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-btn dt-btn-primary h-12 flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire Price on WhatsApp
                  </a>
                )}
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dt-btn dt-btn-outline mt-3 w-full text-xs"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-pink)]" />
                Need help matching colours? Chat on WhatsApp
              </a>

              {/* Transparent missing metadata notice */}
              {product.missingDataNotes && product.missingDataNotes.length > 0 && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[var(--color-peach-tint)] p-3.5 text-xs text-[var(--color-ink-muted)]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-orange)]" />
                  <div>
                    <p className="font-semibold text-[var(--color-charcoal)]">
                      Pending Catalogue Details
                    </p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4">
                      {product.missingDataNotes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Accordions */}
              <div className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {/* Shipping & Dispatch */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')
                    }
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold"
                  >
                    <span>Shipping, Dispatch &amp; Safe Delivery</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'shipping' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'shipping' && (
                    <ul className="space-y-2 pb-4 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {PRODUCT_SHIPPING_SNIPPET.map((item) => (
                        <li key={item.label}>
                          <strong className="text-[var(--color-charcoal)]">{item.label}:</strong>{' '}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Craft Highlights & Dimensions */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'details' ? null : 'details')
                    }
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold"
                  >
                    <span>Craft Highlights &amp; Materials</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'details' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'details' && (
                    <div className="space-y-2 pb-4 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      <ul className="list-disc space-y-1 pl-4">
                        {product.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                      {product.dimensions && (
                        <p className="pt-2">
                          <strong className="text-[var(--color-charcoal)]">Dimensions:</strong>{' '}
                          {product.dimensions}
                        </p>
                      )}
                      {product.materials && (
                        <p>
                          <strong className="text-[var(--color-charcoal)]">Materials:</strong>{' '}
                          {product.materials}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Care Instructions */}
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold"
                  >
                    <span>Care Instructions</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'care' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'care' && (
                    <div className="space-y-2 pb-4 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      <p className="italic">{careGuide.appliesTo}</p>
                      <ul className="space-y-1.5">
                        {careGuide.items.map((item) => (
                          <li key={item.label}>
                            <strong className="text-[var(--color-charcoal)]">{item.label}:</strong>{' '}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Related Products */}
      <section className="dt-section">
        <div className="dt-container">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="dt-eyebrow">You Might Also Love</span>
              <h2 className="mt-2 font-display text-[length:var(--text-2xl)] font-medium">
                More from the Studio
              </h2>
            </div>
            <Link
              to="/collections/all"
              className="text-xs font-semibold text-[var(--color-pink)] underline underline-offset-4"
            >
              View All
            </Link>
          </div>
          <StaggerRevealGrid
            depsKey={product.id}
            className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </StaggerRevealGrid>
        </div>
      </section>
    </PageTransition>
  );
}
