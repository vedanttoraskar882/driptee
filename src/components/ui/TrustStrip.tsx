import { MessageCircle, PackageCheck, Sparkles, Tag } from 'lucide-react';
import { TRUST_STRIP_ITEMS } from '@/data/policies';
import { Reveal } from '@/components/motion/MotionPrimitives';

const ICONS = {
  handmade: Sparkles,
  packaging: PackageCheck,
  prepaid: Tag,
  concierge: MessageCircle,
} as const;

const ACCENT_BG = {
  pink: 'bg-[var(--color-pink-soft)] text-[var(--color-pink)]',
  orange: 'bg-[var(--color-orange-soft)] text-[var(--color-orange)]',
  yellow: 'bg-[var(--color-yellow-soft)] text-[#9e6900]',
} as const;

export function TrustStrip({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-label="Why shop with driPtee Studio"
      className={compact ? 'py-6' : 'border-y border-[var(--color-border)] bg-[var(--color-peach-tint)] py-14'}
    >
      <div className={compact ? '' : 'dt-container'}>
        <div
          className={`grid gap-6 ${
            compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {TRUST_STRIP_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Sparkles;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                  <div
                    className={`mb-3.5 flex h-10 w-10 items-center justify-center rounded-full ${ACCENT_BG[item.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-medium text-[var(--color-charcoal)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
