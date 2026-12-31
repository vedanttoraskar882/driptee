import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { COLLECTIONS, getCollectionBySlug, getProductsByCollection } from '@/data/catalog';
import { ProductCard } from '@/components/ui/ProductCard';
import { HeadlineReveal, PageTransition, StaggerRevealGrid } from '@/components/motion/MotionPrimitives';
import { TrustStrip } from '@/components/ui/TrustStrip';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
type PriceFilter = 'all' | 'under-1500' | '1500-2500' | 'above-2500';

export function CollectionsPage({ forcedSlug }: { forcedSlug?: string }) {
  const params = useParams<{ slug: string }>();
  const activeSlug = forcedSlug || params.slug || 'all';
  const collection = getCollectionBySlug(activeSlug) || COLLECTIONS[0];

  const [sort, setSort] = useState<SortOption>('featured');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filtered = useMemo(() => {
    const base = getProductsByCollection(collection.slug);
    const byFilters = base.filter((p) => {
      if (onlyAvailable && !p.available) return false;
      if (priceFilter === 'all') return true;
      if (p.priceInr === null) return false;
      if (priceFilter === 'under-1500') return p.priceInr <= 1500;
      if (priceFilter === '1500-2500') return p.priceInr > 1500 && p.priceInr <= 2500;
      if (priceFilter === 'above-2500') return p.priceInr > 2500;
      return true;
    });

    const sorted = [...byFilters];
    if (sort === 'price-asc') {
      sorted.sort((a, b) => (a.priceInr ?? 999999) - (b.priceInr ?? 999999));
    } else if (sort === 'price-desc') {
      sorted.sort((a, b) => (b.priceInr ?? -1) - (a.priceInr ?? -1));
    } else if (sort === 'name-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [collection.slug, sort, priceFilter, onlyAvailable]);

  return (
    <PageTransition>
      {/* Editorial Collection Banner */}
      <section className="relative overflow-hidden bg-[var(--color-charcoal)] text-white">
        <img
          src={collection.bannerImage}
          alt={collection.title}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/85 via-[var(--color-charcoal)]/45 to-transparent" />
        <div className="dt-container relative py-16 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-cream)]/18 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[var(--color-peach)] uppercase backdrop-blur-sm">
            {collection.eyebrow}
          </span>
          <HeadlineReveal
            text={collection.title}
            className="mt-4 font-display text-[length:var(--text-4xl)] font-medium text-[#fffdf9]"
          />
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            {collection.description}
          </p>
          {collection.isProposedGrouping && (
            <p className="mt-3 text-[11px] text-white/65">
              Collection grouping organized by product type (pending final Shopify collection mapping).
            </p>
          )}
        </div>
      </section>

      {/* Category Pills + Filter Toolbar */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="dt-container py-5">
          {/* Collection Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-3">
            {COLLECTIONS.map((col) => {
              const isActive = col.slug === collection.slug;
              return (
                <Link
                  key={col.slug}
                  to={`/collections/${col.slug}`}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-all ${
                    isActive
                      ? 'border-[var(--color-pink)] bg-[var(--color-pink)] text-white shadow-sm'
                      : 'border-[var(--color-border)] bg-[var(--color-cream)] text-[var(--color-charcoal)] hover:border-[var(--color-pink)] hover:text-[var(--color-pink)]'
                  }`}
                >
                  {col.title}
                </Link>
              );
            })}
          </div>

          {/* Filters & Sort */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-ink-muted)] uppercase tracking-[0.08em]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filter:
              </span>
              <select
                aria-label="Filter by price range"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-3.5 py-1.5 text-xs font-medium focus:border-[var(--color-pink)] focus:outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under-1500">₹1,500 &amp; below</option>
                <option value="1500-2500">₹1,501 – ₹2,500</option>
                <option value="above-2500">Above ₹2,500</option>
              </select>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="accent-[var(--color-pink)]"
                />
                In Stock / Priced Only
              </label>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="text-[var(--color-ink-subtle)]">
                {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
              </span>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-3.5 py-1.5 text-xs font-medium focus:border-[var(--color-pink)] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="dt-section">
        <div className="dt-container">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl font-medium">No pieces match those filters</p>
              <button
                type="button"
                onClick={() => {
                  setPriceFilter('all');
                  setOnlyAvailable(false);
                }}
                className="dt-btn dt-btn-outline mt-5 text-xs"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <StaggerRevealGrid
              depsKey={`${collection.slug}-${sort}-${priceFilter}-${onlyAvailable}`}
              className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </StaggerRevealGrid>
          )}
        </div>
      </section>

      <TrustStrip />
    </PageTransition>
  );
}
