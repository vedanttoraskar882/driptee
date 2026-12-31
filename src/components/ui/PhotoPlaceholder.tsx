import { ImageOff } from 'lucide-react';

/**
 * Empty photo slot component — used strictly when a requested brand/editorial
 * photograph has not been supplied yet. Never uses stock or AI filler imagery.
 */
export function PhotoPlaceholder({
  label,
  hint = 'Photo to be supplied',
  aspectClass = 'aspect-[4/5]',
  className = '',
}: {
  label: string;
  hint?: string;
  aspectClass?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Missing photo: ${label}`}
      className={`dt-photo-placeholder ${aspectClass} w-full rounded-[var(--radius-lg)] p-6 ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-peach-light)] text-[var(--color-pink)]">
        <ImageOff className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-display text-base font-medium text-[var(--color-charcoal)]">{label}</p>
      <p className="mt-1 max-w-[24ch] text-xs text-[var(--color-ink-subtle)]">{hint}</p>
    </div>
  );
}
