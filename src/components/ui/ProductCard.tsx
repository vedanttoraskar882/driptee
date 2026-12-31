import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { Product } from '@/types/catalog';
import { formatINR } from '@/config/brand';
import { useCart } from '@/context/CartContext';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  const primaryImage = product.images.find((i) => !i.annotated) ?? product.images[0];
  const secondaryImage =
    product.images.find((i) => i.src !== primaryImage?.src && !i.annotated) ?? null;

  const defaultVariant = product.variants[0];
  const canQuickAdd =
    Boolean(defaultVariant) &&
    defaultVariant.available &&
    defaultVariant.priceInr !== null &&
    product.priceInr !== null;

  return (
    <article
      data-stagger-item
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-cream-warm)]">
        <Link
          to={`/products/${product.handle}`}
          className="block h-full w-full"
          aria-label={`View ${product.title}`}
        >
          {primaryImage ? (
            <>
              <img
                src={primaryImage.src}
                alt={primaryImage.alt}
                loading="lazy"
                className={`h-full w-full object-cover transition-all duration-700 ease-[var(--ease-editorial)] ${
                  hovered && secondaryImage
                    ? 'scale-105 opacity-0'
                    : hovered
                      ? 'scale-105 opacity-100'
                      : 'scale-100 opacity-100'
                }`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage.src}
                  alt={secondaryImage.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-editorial)] ${
                    hovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                  }`}
                />
              )}
            </>
          ) : (
            <div className="dt-photo-placeholder h-full w-full p-4 text-xs">No photo supplied</div>
          )}
        </Link>

        {/* Subtle editorial badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.priceInr === null && (
            <span className="rounded-full bg-[var(--color-yellow)] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[var(--color-charcoal)] uppercase">
              Price Pending
            </span>
          )}
          {product.isNewArrival && product.priceInr !== null && (
            <span className="rounded-full bg-[var(--color-cream)]/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.09em] text-[var(--color-pink)] uppercase shadow-sm">
              New
            </span>
          )}
          {product.isBestseller && product.priceInr !== null && (
            <span className="rounded-full bg-[var(--color-charcoal)]/88 px-2.5 py-1 text-[10px] font-semibold tracking-[0.09em] text-[#fffdf9] uppercase">
              Bestseller
            </span>
          )}
        </div>

        {/* Quick Add button */}
        {canQuickAdd && (
          <button
            type="button"
            onClick={() => addItem(product, defaultVariant, 1)}
            aria-label={`Add ${product.title} to bag`}
            className="absolute right-3 bottom-3 flex h-10 items-center gap-1.5 rounded-full bg-[var(--color-cream)]/95 px-3.5 text-xs font-semibold text-[var(--color-charcoal)] shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 hover:bg-[var(--color-pink)] hover:text-[#fffdf9] md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          >
            <Plus className="h-3.5 w-3.5" />
            Quick Add
          </button>
        )}
      </div>

      {/* Text metadata */}
      <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[var(--color-ink-subtle)] uppercase">
            {product.categoryLabel}
          </p>
          <h3 className="mt-0.5 truncate font-display text-lg font-medium text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-pink)]">
            <Link to={`/products/${product.handle}`}>{product.title}</Link>
          </h3>
        </div>
        <div className="shrink-0 text-right">
          {product.priceInr !== null ? (
            <p className="text-[15px] font-semibold text-[var(--color-charcoal)]">
              {formatINR(product.priceInr)}
            </p>
          ) : (
            <p className="text-xs font-semibold text-[var(--color-orange)]">Enquire</p>
          )}
        </div>
      </div>
    </article>
  );
}
