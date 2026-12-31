import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Gift, Mail, MessageCircle, Sparkles, Users } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/config/brand';
import { WORK_WITH_US_CONTENT } from '@/data/policies';
import { validateGiftingForm } from '@/utils/validation';
import type { ValidationErrors } from '@/utils/validation';
import { FloatingDoodle, HeadlineReveal, PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { TrustStrip } from '@/components/ui/TrustStrip';

export function WorkWithUsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: 'Wedding / Festive Gifting',
    quantity: '',
    details: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateGiftingForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Without a backend form webhook configured, prepare a clean WhatsApp/email handoff
    setSubmitted(true);
  };

  const whatsappPrefill = buildWhatsAppUrl(
    `Hi driPtee Studio! I'd like to enquire about ${form.occasion || 'custom / gifting orders'}.\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nEst. Quantity: ${form.quantity}\nDetails: ${form.details}`
  );

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[var(--color-peach-tint)] py-14 sm:py-20">
        <FloatingDoodle
          src={BRAND.doodles.frame}
          className="absolute right-8 bottom-6 hidden w-24 opacity-60 lg:block"
          distance={8}
          rotate={4}
        />
        <div className="dt-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="dt-eyebrow">
              <Gift className="h-3.5 w-3.5" />
              Custom &amp; Corporate Gifting
            </span>
            <HeadlineReveal
              text={WORK_WITH_US_CONTENT.heading}
              className="mt-4 font-display text-[length:var(--text-4xl)] font-medium text-[var(--color-charcoal)]"
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              {WORK_WITH_US_CONTENT.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hi driPtee Studio! I would like to discuss a custom / gifting order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="dt-btn dt-btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                {WORK_WITH_US_CONTENT.track1.ctaLabel}
              </a>
              <a
                href={`mailto:${BRAND.contact.email}?subject=Custom%20%26%20Gifting%20Enquiry`}
                className="dt-btn dt-btn-outline"
              >
                <Mail className="h-4 w-4" />
                {BRAND.contact.email}
              </a>
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-card)]">
              <img
                src="/assets/banners/mobile-3.webp"
                alt="driPtee Studio custom-branded peach gift bags with orange ribbon handles"
                className="h-full w-full object-cover"
              />
              <div className="absolute right-4 bottom-4 left-4 rounded-[var(--radius-md)] bg-[var(--color-cream)]/92 p-4 backdrop-blur-md">
                <p className="font-display text-sm font-medium text-[var(--color-pink)]">
                  {BRAND.bagTagline}
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                  {WORK_WITH_US_CONTENT.track1.note}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Track 1 + Enquiry Form */}
      <section className="dt-section">
        <div className="dt-container grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-5">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-pink-soft)] px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-[var(--color-pink)] uppercase">
                <Sparkles className="h-3 w-3" /> Track 01
              </span>
              <h2 className="mt-4 font-display text-2xl font-medium">
                {WORK_WITH_US_CONTENT.track1.title}
              </h2>
              <p className="mt-4 rounded-xl bg-[var(--color-yellow-soft)] p-4 text-sm font-medium text-[var(--color-charcoal)]">
                <strong>Note:</strong> {WORK_WITH_US_CONTENT.track1.note}
              </p>
            </div>

            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-peach-tint)] p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-[var(--color-orange)] uppercase">
                <Users className="h-3 w-3" /> Track 02
              </span>
              <h2 className="mt-4 font-display text-2xl font-medium">
                {WORK_WITH_US_CONTENT.track2.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {WORK_WITH_US_CONTENT.track2.body}
              </p>
              <a
                href={`mailto:${BRAND.contact.email}?subject=Portfolio%20%2F%20Collaboration%20with%20driPtee%20Studio`}
                className="dt-btn dt-btn-dark mt-6 text-xs"
              >
                <Mail className="h-4 w-4" />
                {WORK_WITH_US_CONTENT.track2.ctaLabel}
              </a>
            </div>
          </Reveal>

          {/* Gifting & Custom Order Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)] sm:p-10">
              <h2 className="font-display text-2xl font-medium sm:text-3xl">
                Send a Custom or Gifting Enquiry
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                Share your occasion, quantity, and ideas — we&apos;ll help you send the details directly to the studio.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-[var(--radius-lg)] bg-[var(--color-peach-light)] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-pink)]" />
                  <h3 className="mt-3 font-display text-2xl font-medium">Enquiry Ready to Send</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-muted)]">
                    Form email delivery is not connected to a server webhook yet, so please send
                    your prepared enquiry directly via WhatsApp or email below.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappPrefill}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dt-btn dt-btn-primary"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={`mailto:${BRAND.contact.email}?subject=${encodeURIComponent(`Custom Enquiry: ${form.occasion}`)}&body=${encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nQuantity: ${form.quantity}\n\n${form.details}`)}`}
                      className="dt-btn dt-btn-outline"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs font-medium underline underline-offset-4"
                  >
                    Edit enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gift-name" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        Full Name *
                      </label>
                      <input
                        id="gift-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="gift-phone" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="gift-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gift-email" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        Email *
                      </label>
                      <input
                        id="gift-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="gift-qty" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        Estimated Quantity *
                      </label>
                      <input
                        id="gift-qty"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        placeholder="e.g. 25 boxes / 1 custom platter"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.quantity && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.quantity}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gift-occasion" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                      Enquiry Type *
                    </label>
                    <select
                      id="gift-occasion"
                      value={form.occasion}
                      onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                    >
                      <option>Wedding / Festive Gifting</option>
                      <option>Corporate Gifting</option>
                      <option>Custom Home Commission</option>
                      <option>Wholesale / Retail / Interior Trade</option>
                      <option>Artisan Collaboration / Careers</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="gift-details" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                      Tell Us About Your Idea *
                    </label>
                    <textarea
                      id="gift-details"
                      rows={4}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Preferred pieces, colour palette, event date or room styling notes..."
                      className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                    />
                    {errors.details && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.details}</p>}
                  </div>

                  <button type="submit" className="dt-btn dt-btn-primary w-full sm:w-auto">
                    Prepare Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <TrustStrip />
    </PageTransition>
  );
}
