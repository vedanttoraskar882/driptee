import { AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/config/brand';
import { SHIPPING_POLICY_SECTIONS } from '@/data/policies';
import { HeadlineReveal, PageTransition } from '@/components/motion/MotionPrimitives';

export function ShippingPolicyPage() {
  return (
    <PageTransition>
      <section className="dt-section">
        <div className="dt-container-narrow">
          <span className="dt-eyebrow">Customer Information</span>
          <HeadlineReveal
            text="Shipping & Delivery"
            className="mt-3 font-display text-[length:var(--text-4xl)] font-medium"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Every piece at driPtee Studio is handcrafted in small batches in our studio. Because we
            work with natural wood, hand-poured resin, and artisanal textiles, we take extra time to
            inspect and securely pack your order before it leaves our studio.
          </p>

          <div className="mt-10 space-y-8">
            {SHIPPING_POLICY_SECTIONS.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7"
              >
                <h2 className="font-display text-xl font-medium text-[var(--color-charcoal)]">
                  {sec.heading}
                </h2>
                {'intro' in sec && sec.intro && (
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{sec.intro}</p>
                )}
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-pink)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

/**
 * Placeholder Policy Page for Returns & Refunds, Privacy Policy, and Terms & Conditions.
 * Per project guidelines: NEVER invent legal policies or unsupported guarantees.
 */
export function PlaceholderPolicyPage({
  title,
  note,
}: {
  title: string;
  note: string;
}) {
  return (
    <PageTransition>
      <section className="dt-section">
        <div className="dt-container-narrow">
          <span className="dt-eyebrow">Customer Information</span>
          <HeadlineReveal
            text={title}
            className="mt-3 font-display text-[length:var(--text-4xl)] font-medium"
          />

          <div className="mt-8 rounded-[var(--radius-xl)] border border-dashed border-[var(--color-pink)]/45 bg-[var(--color-peach-tint)] p-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-pink)]" />
              <div>
                <h2 className="font-display text-xl font-medium text-[var(--color-charcoal)]">
                  Official Policy Document Pending
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {note}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  To avoid inventing legal terms or unsupported guarantees, this section is left as
                  a placeholder until driPtee Studio supplies the finalized policy text.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(`Hi driPtee Studio! I have a question regarding ${title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-btn dt-btn-primary text-xs"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                  <a href={`mailto:${BRAND.contact.email}`} className="dt-btn dt-btn-outline text-xs">
                    <Mail className="h-4 w-4" />
                    {BRAND.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
