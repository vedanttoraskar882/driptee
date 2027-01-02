import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { OUR_STORY_CONTENT } from '@/data/policies';
import {
  FloatingDoodle,
  HeadlineReveal,
  PageTransition,
  ParallaxImage,
  Reveal,
} from '@/components/motion/MotionPrimitives';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { TrustStrip } from '@/components/ui/TrustStrip';

function MediumCardMedia({
  gallery,
  title,
  missingPhotoLabel,
}: {
  gallery: ReadonlyArray<{ readonly src: string; readonly alt: string }>;
  title: string;
  missingPhotoLabel: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (gallery.length === 0) {
    return (
      <div className="p-4 pb-0">
        <PhotoPlaceholder
          label={missingPhotoLabel}
          hint="Photo to be supplied."
          aspectClass="aspect-[4/3]"
        />
      </div>
    );
  }

  if (gallery.length === 1) {
    return (
      <ParallaxImage
        src={gallery[0].src}
        alt={gallery[0].alt || title}
        className="aspect-[4/3] w-full"
        strength={28}
      />
    );
  }

  return (
    <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-cream-warm)]">
      {gallery.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-editorial)] ${
            i === activeIdx
              ? 'scale-100 opacity-100'
              : 'scale-105 opacity-0'
          }`}
        />
      ))}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[var(--color-charcoal)]/55 px-2.5 py-1.5 backdrop-blur-sm">
        {gallery.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIdx(i)}
            aria-label={`View ${title} photo ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIdx ? 'w-5 bg-[var(--color-peach)]' : 'w-1.5 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <PageTransition>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-[var(--color-peach-tint)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <FloatingDoodle
          src={BRAND.doodles.brushes}
          className="absolute -top-4 right-4 hidden w-28 opacity-75 md:block lg:right-12 lg:w-36"
          distance={9}
          rotate={5}
        />
        <div className="dt-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="dt-eyebrow justify-center">
              <Sparkles className="h-3.5 w-3.5" />
              Our Story &amp; Craft
            </span>
            <HeadlineReveal
              text={OUR_STORY_CONTENT.originHeading}
              className="mt-4 font-display text-[length:var(--text-4xl)] font-medium text-[var(--color-charcoal)]"
            />
            <p className="mt-6 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              {OUR_STORY_CONTENT.originBody}
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Brand Origin + Missing Founder Candid Slot */}
      <section className="dt-section">
        <div className="dt-container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <figure className="relative mx-auto max-w-[520px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[calc(var(--radius-xl)+0.5rem)] border border-[var(--color-peach)] bg-[var(--color-peach-tint)] sm:-inset-3"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-cream-warm)] shadow-[var(--shadow-card)]">
                <img
                  src="/assets/story/founder-deepti-and-mom.webp"
                  alt="Deepti Saxena, Founder & Lead Designer of driPtee Studio, alongside her mother"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="relative z-10 mt-4 text-center text-xs font-medium tracking-[0.04em] text-[var(--color-ink-muted)]">
                Deepti Saxena &amp; her mother — the heart behind driPtee Studio
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <span className="dt-eyebrow">The Founder&apos;s Note</span>
            <blockquote className="mt-5 font-display text-2xl leading-[1.35] font-normal italic text-[var(--color-charcoal)] sm:text-3xl">
              &ldquo;{OUR_STORY_CONTENT.founderQuote}&rdquo;
            </blockquote>
            <p className="mt-6 text-sm font-semibold tracking-[0.04em] text-[var(--color-pink)]">
              {OUR_STORY_CONTENT.founderAttribution}
            </p>

            <div className="mt-10 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-cream-warm)] p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase">
                From Our Brand Lookbook
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {[
                  { name: 'Pink', hex: '#ED1162' },
                  { name: 'Orange', hex: '#EF4523' },
                  { name: 'Yellow', hex: '#FBAC18' },
                  { name: 'Peach', hex: '#FDD1B0' },
                ].map((sw) => (
                  <div key={sw.hex} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span className="text-xs font-medium text-[var(--color-charcoal)]">{sw.hex}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: Three Mediums */}
      <section className="dt-section bg-[var(--color-cream-warm)]">
        <div className="dt-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dt-eyebrow justify-center">Craft &amp; Process</span>
            <h2 className="mt-3 font-display text-[length:var(--text-3xl)] font-medium">
              {OUR_STORY_CONTENT.mediumsHeading}
            </h2>
            <p className="mt-3 text-sm text-[var(--color-ink-muted)] sm:text-base">
              {OUR_STORY_CONTENT.mediumsSub}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {OUR_STORY_CONTENT.mediums.map((m, idx) => (
              <Reveal key={m.title} delay={idx * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <MediumCardMedia
                    gallery={m.gallery}
                    title={m.title}
                    missingPhotoLabel={m.missingPhotoLabel}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-medium text-[var(--color-charcoal)]">
                      {m.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {m.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Design Philosophy */}
      <section className="dt-section relative overflow-hidden">
        <FloatingDoodle
          src={BRAND.doodles.candle}
          className="absolute bottom-6 left-4 hidden w-20 opacity-65 lg:block"
          distance={8}
          rotate={3}
        />
        <div className="dt-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dt-eyebrow justify-center">Our Design Philosophy</span>
            <h2 className="mt-3 font-display text-[length:var(--text-3xl)] font-medium">
              {OUR_STORY_CONTENT.philosophyHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {OUR_STORY_CONTENT.philosophyIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {OUR_STORY_CONTENT.pillars.map((pillar, idx) => {
              const barColor =
                pillar.accent === 'pink'
                  ? 'bg-[var(--color-pink)]'
                  : pillar.accent === 'orange'
                    ? 'bg-[var(--color-orange)]'
                    : 'bg-[var(--color-yellow)]';
              return (
                <Reveal key={pillar.num} delay={idx * 0.08}>
                  <div className="flex h-full flex-col rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)]">
                    <div className={`mb-5 h-1.5 w-14 rounded-full ${barColor}`} />
                    <span className="font-display text-4xl font-semibold text-[var(--color-charcoal)]/15">
                      {pillar.num}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-medium text-[var(--color-charcoal)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {pillar.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/collections/all" className="dt-btn dt-btn-primary">
              Explore the Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pages/work-with-us" className="dt-btn dt-btn-outline">
              Custom &amp; Gifting Orders
            </Link>
          </div>
        </div>
      </section>

      <TrustStrip />
    </PageTransition>
  );
}
