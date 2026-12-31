import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Instagram, Sparkles } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { COLLECTIONS, PRODUCTS } from '@/data/catalog';
import { OUR_STORY_CONTENT } from '@/data/policies';
import { isValidEmail } from '@/utils/validation';
import { ProductCard } from '@/components/ui/ProductCard';
import { TrustStrip } from '@/components/ui/TrustStrip';
import {
  FloatingDoodle,
  HeadlineReveal,
  PageTransition,
  ParallaxImage,
  Reveal,
  StaggerRevealGrid,
} from '@/components/motion/MotionPrimitives';

const HERO_SLIDES = [
  {
    desktop: '/assets/banners/desktop-1.webp',
    mobile: '/assets/banners/mobile-1.webp',
    alt: 'Gulaboo Baithak hand-painted lotus and block-print dining table linen set',
    caption: 'Gulaboo Baithak — Table Linens',
  },
  {
    desktop: '/assets/banners/desktop-2.webp',
    mobile: '/assets/banners/mobile-2.webp',
    alt: 'Mark of Hills hand-painted cushion covers styled in rust, mustard and cream',
    caption: 'Mark of Hills — Hand-Painted Cushions',
  },
  {
    desktop: '/assets/banners/desktop-3.webp',
    mobile: '/assets/banners/mobile-1.webp',
    alt: 'Sun Kissed scalloped mini cushion covers picnic spread',
    caption: 'Sun Kissed — Mini Cushions',
  },
  {
    desktop: '/assets/banners/desktop-4.webp',
    mobile: '/assets/banners/mobile-2.webp',
    alt: 'Timeless Bloom ruffled table linen set with hand-painted hummingbird napkins',
    caption: 'Timeless Bloom — Table Linens',
  },
];

const INSTAGRAM_TILES = [
  { src: '/assets/products/gulaboo-baithak/01-photo.webp', alt: 'Gulaboo Baithak dining table linen set' },
  { src: '/assets/products/sunlit-botanica/01-photo.webp', alt: 'Sunlit Botanica preserved flower resin platter' },
  { src: '/assets/products/mark-of-hills/03-photo.webp', alt: 'Mark of Hills hand-painted cushions' },
  { src: '/assets/products/plum-and-tangerine/01-photo.webp', alt: 'Plum & Tangerine ribbed accent lamp' },
  { src: '/assets/products/love-gently-tufted-coasters/01-photo.webp', alt: 'Love Gently punch needle coasters' },
  { src: '/assets/products/ocean-resin-decor-platter/01-photo.webp', alt: 'Ocean Resin Decor Platter wave pours' },
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival && p.priceInr !== null).slice(0, 4);
  const featuredCollections = COLLECTIONS.filter((c) => c.slug !== 'all').slice(0, 4);
  const activeSlide = HERO_SLIDES[slideIdx];

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
  };

  return (
    <PageTransition>
      {/* 1. FULL-WIDTH ARTISTIC HERO */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[var(--color-charcoal)] sm:min-h-[84vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={prefersReduced ? false : { opacity: 0.35, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={activeSlide.mobile} />
              <img
                src={activeSlide.desktop}
                alt={activeSlide.alt}
                className="h-full w-full object-cover object-center"
              />
            </picture>
          </motion.div>
        </AnimatePresence>

        {/* Soft warm editorial gradient overlay for crisp legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e]/78 via-[#1e1e1e]/26 to-transparent"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="dt-container relative z-10 flex min-h-[78vh] flex-col justify-end pt-24 pb-14 sm:min-h-[84vh] sm:pb-20">
          <div className="max-w-3xl">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-cream)]/16 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--color-peach)] uppercase backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-yellow)]" />
              Handcrafted in Lucknow · Small-Batch Studio
            </motion.span>

            <HeadlineReveal
              text={BRAND.hero.headline}
              className="mt-5 font-display text-[length:var(--text-hero)] leading-[1.04] font-medium text-[#fffdf9] drop-shadow-sm"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.65 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#fffdf9]/90 sm:text-lg"
            >
              {BRAND.hero.subtext}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.65 }}
              className="mt-8 flex flex-wrap gap-3.5"
            >
              <Link to={BRAND.hero.primaryCta.to} className="dt-btn dt-btn-primary">
                {BRAND.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to={BRAND.hero.secondaryCta.to} className="dt-btn dt-btn-outline-light">
                {BRAND.hero.secondaryCta.label}
              </Link>
            </motion.div>
          </div>

          {/* Slide indicators & active piece tag */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/18 pt-5">
            <p className="text-xs font-medium tracking-[0.06em] text-white/80">
              {activeSlide.caption}
            </p>
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.desktop}
                  type="button"
                  role="tab"
                  aria-selected={i === slideIdx}
                  aria-label={`Show slide ${i + 1}: ${s.caption}`}
                  onClick={() => setSlideIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === slideIdx
                      ? 'w-8 bg-[var(--color-yellow)]'
                      : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Color Marquee */}
      <div
        className="overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-peach)] py-3 text-[var(--color-charcoal)]"
        aria-hidden="true"
      >
        <div className="dt-marquee-track flex items-center gap-8 text-xs font-semibold tracking-[0.18em] uppercase">
          {Array.from({ length: 2 }).map((_, loop) => (
            <div key={loop} className="flex items-center gap-8 pr-8">
              <span>Hand-Painted Textiles</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-pink)]" />
              <span>Bespoke Resin &amp; Teak Wood</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
              <span>{BRAND.tagline}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-pink)]" />
              <span>Small-Batch · Made in India</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
              <span>Free Shipping Above ₹1,999</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-pink)]" />
            </div>
          ))}
        </div>
      </div>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="dt-section relative overflow-hidden">
        <FloatingDoodle
          src={BRAND.doodles.cushions}
          className="absolute top-12 right-4 hidden w-24 opacity-50 lg:block xl:right-12 xl:w-28"
          distance={9}
          rotate={4}
        />
        <div className="dt-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="dt-eyebrow">Curated Edits</span>
              <h2 className="mt-2 font-display text-[length:var(--text-3xl)] font-medium">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/collections/all"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-pink)]"
            >
              Shop All
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerRevealGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCollections.map((col, idx) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                data-stagger-item
                className={`group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)] ${
                  idx % 2 === 1 ? 'lg:mt-7' : ''
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-cream-warm)]">
                  <img
                    src={col.bannerImage}
                    alt={col.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-charcoal)]/65 to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-[var(--color-cream)]/95 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--color-pink)] uppercase">
                    {col.eyebrow}
                  </span>
                </div>
                <div className="flex items-center justify-between p-5">
                  <h3 className="font-display text-xl font-medium text-[var(--color-charcoal)] group-hover:text-[var(--color-pink)]">
                    {col.title}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[var(--color-ink-subtle)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-pink)]" />
                </div>
              </Link>
            ))}
          </StaggerRevealGrid>
        </div>
      </section>

      {/* 3. BRAND INTRODUCTION STRIP (Block B from homepage blocks.pdf) */}
      <section className="relative overflow-hidden bg-[var(--color-pink)] py-16 text-[#fffdf9] sm:py-24">
        <FloatingDoodle
          src={BRAND.doodles.swatches}
          className="absolute bottom-4 left-6 hidden w-20 opacity-20 brightness-0 invert lg:block"
          distance={8}
          rotate={5}
        />
        <div className="dt-container-narrow relative text-center">
          <Reveal>
            <img
              src={BRAND.logos.mainSquare}
              alt="driPtee logo mark"
              className="mx-auto mb-6 h-16 w-16 rounded-2xl border border-white/25 object-cover shadow-lg sm:h-20 sm:w-20"
            />
            <p className="font-display text-[length:var(--text-2xl)] leading-[1.35] font-normal">
              {BRAND.introStrip.copy}
            </p>
            <Link
              to={BRAND.introStrip.ctaTo}
              className="dt-btn dt-btn-outline-light mt-8"
            >
              {BRAND.introStrip.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. BESTSELLING PRODUCTS */}
      <section className="dt-section">
        <div className="dt-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="dt-eyebrow">Most Loved</span>
              <h2 className="mt-2 font-display text-[length:var(--text-3xl)] font-medium">
                Bestselling Pieces
              </h2>
            </div>
            <Link
              to="/collections/all"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-pink)]"
            >
              View All Pieces
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <StaggerRevealGrid className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerRevealGrid>
        </div>
      </section>

      {/* 5. HANDCRAFTED BRAND PHILOSOPHY (Editorial Split with Parallax) */}
      <section className="dt-section overflow-hidden bg-[var(--color-cream-warm)]">
        <div className="dt-container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <ParallaxImage
              src="/assets/banners/mobile-1.webp"
              alt="Hand-painted lotus runner and block-print fabric detail"
              className="aspect-[4/5] rounded-[var(--radius-xl)]"
              strength={34}
            />
            <ParallaxImage
              src="/assets/banners/mobile-2.webp"
              alt="Natural wood and resin platter glowing in warm light"
              className="mt-8 aspect-[4/5] rounded-[var(--radius-xl)]"
              strength={-30}
            />
          </div>

          <Reveal className="lg:col-span-6">
            <span className="dt-eyebrow">Our Design Philosophy</span>
            <h2 className="mt-3 font-display text-[length:var(--text-3xl)] font-medium">
              {OUR_STORY_CONTENT.philosophyHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {OUR_STORY_CONTENT.philosophyIntro}
            </p>
            <ul className="mt-7 space-y-5">
              {OUR_STORY_CONTENT.pillars.map((pillar) => (
                <li
                  key={pillar.num}
                  className="flex gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                >
                  <span className="font-display text-2xl font-semibold text-[var(--color-pink)]">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                      {pillar.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/pages/our-story" className="dt-btn dt-btn-dark mt-8">
              Explore Our Craft Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. NEW ARRIVALS */}
      <section className="dt-section relative overflow-hidden">
        <FloatingDoodle
          src={BRAND.doodles.lamp}
          className="absolute bottom-8 left-3 hidden w-16 opacity-45 xl:block"
          distance={7}
          rotate={3}
        />
        <div className="dt-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="dt-eyebrow">Fresh From the Studio</span>
              <h2 className="mt-2 font-display text-[length:var(--text-3xl)] font-medium">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/collections/all"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-pink)]"
            >
              Browse New In
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <StaggerRevealGrid className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerRevealGrid>
        </div>
      </section>

      {/* 7. CUSTOM & CORPORATE GIFTING SHOWCASE */}
      <section className="relative overflow-hidden bg-[var(--color-peach)] py-16 sm:py-24">
        <div className="dt-container grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-orange)] uppercase">
              Custom &amp; Gifting
            </span>
            <h2 className="mt-4 font-display text-[length:var(--text-3xl)] font-medium text-[var(--color-charcoal)]">
              Thoughtful Gifting, Dressed in driPtee Colour.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-charcoal)]/80 sm:text-base">
              Custom commissions, wedding &amp; festive gifting, wholesale, retail, and interior
              trade partnerships — curated in small batches from our Lucknow studio.
            </p>
            <p className="mt-4 inline-block rounded-xl bg-white/75 px-4 py-2.5 text-xs font-medium text-[var(--color-charcoal)]">
              Custom orders require a 50% advance deposit and 10–14 days production lead time.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/pages/work-with-us" className="dt-btn dt-btn-dark">
                Explore Custom &amp; Gifting
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/collections/coasters" className="dt-btn dt-btn-outline">
                Gifting Under ₹1,000
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)] sm:aspect-[5/4]">
              <img
                src="/assets/banners/mobile-3.webp"
                alt="driPtee Studio custom peach gift bags with orange ribbon handles"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. BRAND TRUST SECTION (Block C) */}
      <TrustStrip />

      {/* 9. INSTAGRAM SHOWCASE */}
      <section className="dt-section">
        <div className="dt-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="dt-eyebrow">
                <Instagram className="h-3.5 w-3.5" />
                {BRAND.contact.instagramHandle}
              </span>
              <h2 className="mt-2 font-display text-[length:var(--text-3xl)] font-medium">
                Inside the Studio
              </h2>
            </div>
            <a
              href={BRAND.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dt-btn dt-btn-outline text-xs"
            >
              <Instagram className="h-4 w-4 text-[var(--color-pink)]" />
              Follow {BRAND.contact.instagramHandle}
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_TILES.map((tile) => (
              <a
                key={tile.src}
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-cream-warm)]"
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-pink)]/0 transition-colors duration-300 group-hover:bg-[var(--color-pink)]/35">
                  <Instagram className="h-6 w-6 scale-75 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER SUBSCRIPTION */}
      <section className="relative overflow-hidden bg-[var(--color-yellow-soft)] py-16">
        <FloatingDoodle
          src={BRAND.doodles.handCraft}
          className="absolute right-8 bottom-3 hidden w-28 opacity-45 md:block"
          distance={7}
          rotate={3}
        />
        <div className="dt-container-narrow relative text-center">
          <Reveal>
            <span className="dt-eyebrow justify-center">Studio Letters</span>
            <h2 className="mt-2 font-display text-[length:var(--text-2xl)] font-medium sm:text-[length:var(--text-3xl)]">
              First Dibs on Small-Batch Drops
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-ink-muted)]">
              Occasional notes when new hand-painted linens, platters, or festive gifting edits go
              live.
            </p>

            {newsletterDone ? (
              <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[var(--color-pink)] shadow-sm">
                <CheckCircle2 className="h-4 w-4" />
                Thank you! Connect your email provider in Shopify/Klaviyo to persist sign-ups.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                noValidate
                className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 rounded-full border border-[var(--color-border-strong)] bg-white px-5 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                />
                <button type="submit" className="dt-btn dt-btn-primary">
                  Subscribe
                </button>
              </form>
            )}
            {newsletterError && (
              <p className="mt-2 text-xs text-[var(--color-orange)]">{newsletterError}</p>
            )}
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
