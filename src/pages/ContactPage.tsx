import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/config/brand';
import { validateContactForm } from '@/utils/validation';
import type { ValidationErrors } from '@/utils/validation';
import { HeadlineReveal, PageTransition, Reveal } from '@/components/motion/MotionPrimitives';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <section className="dt-section">
        <div className="dt-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dt-eyebrow justify-center">Get in Touch</span>
            <HeadlineReveal
              text="Say Hello to the Studio"
              className="mt-3 font-display text-[length:var(--text-4xl)] font-medium"
            />
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Need help matching colours to your room, tracking an order, or planning a custom gift?
              Reach us directly from our Lucknow studio.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <Reveal className="space-y-4 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <Mail className="h-5 w-5 text-[var(--color-pink)]" />
                <h2 className="mt-3 font-display text-lg font-medium">Email</h2>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="mt-1 block text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  {BRAND.contact.email}
                </a>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <MessageCircle className="h-5 w-5 text-[var(--color-orange)]" />
                <h2 className="mt-3 font-display text-lg font-medium">WhatsApp Business</h2>
                <a
                  href={buildWhatsAppUrl('Hi driPtee Studio!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  {BRAND.contact.whatsappDisplay}
                </a>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <Instagram className="h-5 w-5 text-[var(--color-pink)]" />
                <h2 className="mt-3 font-display text-lg font-medium">Instagram</h2>
                <a
                  href={BRAND.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  {BRAND.contact.instagramHandle}
                </a>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-peach-tint)] p-6">
                <MapPin className="h-5 w-5 text-[var(--color-orange)]" />
                <h2 className="mt-3 font-display text-lg font-medium">Studio Address</h2>
                <address className="mt-1 text-sm not-italic leading-relaxed text-[var(--color-ink-muted)]">
                  {BRAND.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </Reveal>

            {/* Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)] sm:p-10">
                <h2 className="font-display text-2xl font-medium">Send a Message</h2>

                {submitted ? (
                  <div className="mt-6 rounded-[var(--radius-lg)] bg-[var(--color-peach-light)] p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-pink)]" />
                    <h3 className="mt-3 font-display text-xl font-medium">Message Ready to Send</h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-muted)]">
                      Because no live email backend is connected yet, send your message directly via
                      WhatsApp or email below.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          `Hi driPtee Studio!\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dt-btn dt-btn-primary"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send on WhatsApp
                      </a>
                      <a
                        href={`mailto:${BRAND.contact.email}?subject=Website%20Enquiry&body=${encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`)}`}
                        className="dt-btn dt-btn-outline"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.name}</p>}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                          Email *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                        />
                        {errors.email && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                        />
                        {errors.phone && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-[0.08em]">
                        Message *
                      </label>
                      <textarea
                        id="c-msg"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="How can we help?"
                        className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                      />
                      {errors.message && <p className="mt-1 text-xs text-[var(--color-orange)]">{errors.message}</p>}
                    </div>

                    <button type="submit" className="dt-btn dt-btn-primary">
                      Validate &amp; Prepare Message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
