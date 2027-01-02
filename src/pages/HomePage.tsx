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
import { OrganicLiquidBackground } from '@/components/motion/OrganicLiquidBackground';

const HERO_SLIDES = [
  {
    src: '/assets/banners/mobile-1.webp',
    alt: 'Gulaboo Baithak hand-painted lotus and block-print dining table linen set',
    caption: 'Gulaboo Baithak — Table Linens',
    tag: 'Hand-Painted Set',
    to: '/products/gulaboo-baithak',
  },
  {
    src: '/assets/products/mark-of-hills/03-photo.webp',
    alt: 'Mark of Hills hand-painted cushion covers styled in rust, mustard and cream',
    caption: 'Mark of Hills — Hand-Painted Cushions',
    tag: 'Bestseller',
    to: '/products/mark-of-hills',
  },
  {
    src: '/assets/banners/mobile-2.webp',
    alt: 'Sunlit Botanica natural wood and poured resin platter in warm candlelight',
    caption: 'Sunlit Botanica — Resin & Wood Platter',
    tag: 'One of a Kind',
    to: '/products/sunlit-botanica',
  },
  {
    src: '/assets/products/sun-kissed/02-photo.webp',
    alt: 'Sun Kissed scalloped mini cushion covers picnic spread',
    caption: 'Sun Kissed — Mini Cushions',
    tag: 'New Arrival',
    to: '/products/sun-kissed',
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
      {/* 1. ARTISTIC HERO WITH ANIMATED ORGANIC LIQUID BACKGROUND */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#FFFDF9] sm:min-h-[84vh]">
        {/* Flowing Layered Organic Liquid Artwork (strict brand palette) */}
        <OrganicLiquidBackground />

        {/* Subtle editorial floating brand doodle (desktop only) */}
        <FloatingDoodle
          src={BRAND.doodles.brushes}
          className="absolute top-10 left-[44%] z-[2] hidden w-16 opacity-35 xl:block"
          distance={8}
          duration={6.5}
          rotate={4}
        />

        {/* Editorial Split Hero Content */}
        <div className="dt-container relative z-10 grid min-h-[76vh] items-center gap-10 pt-10 pb-20 sm:min-h-[82vh] lg:grid-cols-12 lg:gap-10 lg:pt-8 lg:pb-24">
          {/* Left: Sharp Brand Typography & CTAs on airy warm clearing */}
          <div className="lg:col-span-7 lg:pr-8">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#ED1162]/20 bg-[#FFFDF9]/92 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#ED1162] uppercase shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FBAC18]" />
              Handcrafted in Lucknow · Small-Batch Studio
            </motion.span>

            <HeadlineReveal
              text={BRAND.hero.headline}
              className="mt-6 max-w-[610px] font-display text-[length:var(--text-hero)] leading-[1.03] font-medium text-[#1E1E1E]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#1E1E1E]/88 sm:text-lg"
            >
              {BRAND.hero.subtext}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3.5"
            >
              <Link to={BRAND.hero.primaryCta.to} className="dt-btn dt-btn-primary">
                {BRAND.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to={BRAND.hero.secondaryCta.to} className="dt-btn dt-btn-outline">
                {BRAND.hero.secondaryCta.label}
              </Link>
            </motion.div>

            {/* Brand colour dots micro-accent */}
            <div className="mt-9 hidden items-center gap-3 text-xs font-medium text-[#1E1E1E]/65 sm:flex">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ED1162]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4523]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBAC18]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FDD1B0] ring-1 ring-[#1E1E1E]/15" />
              </div>
              <span>{BRAND.tagline} · Unfiltered Real Craft Photography</span>
            </div>
          </div>

          {/* Right: Unfiltered Real Product Photography in Organic Arch Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[445px]"
          >
            <div className="relative">
              {/* Soft warm frame backing */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-t-[999px] rounded-b-[2rem] border border-[#FFFDF9]/80 bg-[#FFFDF9]/32 backdrop-blur-[2px] sm:-inset-3"
              />

              {/* Arched Showcase Window — ZERO colour filters on product photo */}
              <Link
                to={activeSlide.to}
                className="group relative block aspect-[4/4.65] w-full overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-[#FDD1B0]/30 shadow-[0_24px_60px_rgba(30,30,30,0.18)]"
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>

                <span className="absolute bottom-4 left-4 z-10 rounded-full bg-[#FFFDF9]/95 px-3.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#ED1162] uppercase shadow-sm">
                  {activeSlide.tag}
                </span>
              </Link>

              {/* Caption & Slide Controls (dots on left so fixed concierge button never hides them) */}
              <div className="relative z-10 mt-4 flex items-center justify-between gap-3 rounded-full border border-[#1E1E1E]/10 bg-[#FFFDF9]/94 px-4 py-2.5 shadow-[0_8px_24px_rgba(30,30,30,0.08)] backdrop-blur-sm">
                <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      role="tab"
                      aria-selected={i === slideIdx}
                      aria-label={`Show slide ${i + 1}: ${s.caption}`}
                      onClick={() => setSlideIdx(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === slideIdx
                          ? 'w-6 bg-[#ED1162]'
                          : 'w-2 bg-[#1E1E1E]/25 hover:bg-[#EF4523]'
                      }`}
                    />
                  ))}
                </div>
                <Link
                  to={activeSlide.to}
                  className="truncate text-xs font-semibold text-[#1E1E1E] transition-colors hover:text-[#ED1162]"
                >
                  {activeSlide.caption}
                </Link>
              </div>
            </div>
          </motion.div>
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
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[var(--color-pink)] py-20 text-[#fffdf9] sm:min-h-[540px] sm:py-28">
        {/* Moving Animated Background Video (only inside this pink story strip) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/story/brand-story-poster.webp"
          aria-hidden="true"
          className="dt-story-video pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/assets/story/brand-story-bg.mp4" type="video/mp4" />
        </video>

        {/* Light 10% Brand Pink Tint so the natural video shines clearly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#ED1162]/10"
        />

        <FloatingDoodle
          src={BRAND.doodles.swatches}
          className="absolute bottom-4 left-6 z-[2] hidden w-20 opacity-40 brightness-0 invert drop-shadow-sm lg:block"
          distance={8}
          rotate={5}
        />

        <div className="dt-container-narrow relative z-10 text-center">
          <Reveal>
            <img
              src={BRAND.logos.mainSquare}
              alt="driPtee logo mark"
              className="mx-auto mb-6 h-16 w-16 rounded-2xl border border-white/45 object-cover shadow-[0_14px_34px_rgba(30,30,30,0.28)] sm:h-20 sm:w-20"
            />
            <p
              className="mx-auto max-w-3xl font-display text-[length:var(--text-2xl)] leading-[1.36] font-medium text-[#FFFDF9]"
              style={{
                textShadow:
                  '0 2px 14px rgba(30, 30, 30, 0.72), 0 1px 4px rgba(30, 30, 30, 0.58)',
              }}
            >
              {BRAND.introStrip.copy}
            </p>
            <Link
              to={BRAND.introStrip.ctaTo}
              className="dt-btn dt-btn-outline-light mt-9 bg-[#1E1E1E]/28 shadow-[0_10px_28px_rgba(30,30,30,0.25)]"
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
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[var(--color-peach)] py-20 text-[#FFFDF9] sm:min-h-[540px] sm:py-28">
        {/* Moving Animated Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/gifting/custom-gifting-poster.webp"
          aria-hidden="true"
          className="dt-story-video pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/assets/gifting/custom-gifting-bg.mp4" type="video/mp4" />
        </video>

        {/* Light 10% Brand Peach Tint matching the Story Strip opacity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#FDD1B0]/10"
        />

        <div className="dt-container-narrow relative z-10 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9]/92 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-orange)] uppercase shadow-sm">
              Custom &amp; Gifting
            </span>
            <h2
              className="mx-auto mt-5 max-w-2xl font-display text-[length:var(--text-3xl)] font-medium text-[#FFFDF9]"
              style={{
                textShadow:
                  '0 2px 16px rgba(30, 30, 30, 0.72), 0 1px 4px rgba(30, 30, 30, 0.58)',
              }}
            >
              Thoughtful Gifting, Dressed in driPtee Colour.
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed font-medium text-[#FFFDF9] sm:text-base"
              style={{
                textShadow:
                  '0 2px 14px rgba(30, 30, 30, 0.74), 0 1px 4px rgba(30, 30, 30, 0.6)',
              }}
            >
              Custom commissions, wedding &amp; festive gifting, wholesale, retail, and interior
              trade partnerships — curated in small batches from our Lucknow studio.
            </p>
            <p className="mx-auto mt-5 inline-block rounded-full bg-[#FFFDF9]/90 px-5 py-2 text-xs font-medium text-[var(--color-charcoal)] shadow-sm backdrop-blur-sm">
              Custom orders require a 50% advance deposit and 10–14 days production lead time.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/pages/work-with-us"
                className="dt-btn dt-btn-dark shadow-[0_10px_28px_rgba(30,30,30,0.28)]"
              >
                Explore Custom &amp; Gifting
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/collections/coasters"
                className="dt-btn dt-btn-outline-light bg-[#1E1E1E]/28 shadow-[0_10px_28px_rgba(30,30,30,0.24)]"
              >
                Gifting Under ₹1,000
              </Link>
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
