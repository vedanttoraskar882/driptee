import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, MessageCircle, PackageSearch, Truck } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/config/brand';
import { lookupShipment } from '@/services/shiprocket/tracking';
import type { TrackingLookupResponse } from '@/services/shiprocket/tracking';
import { HeadlineReveal, PageTransition } from '@/components/motion/MotionPrimitives';

export function TrackOrderPage() {
  const [reference, setReference] = useState('');
  const [mode, setMode] = useState<'awb' | 'orderId'>('awb');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<TrackingLookupResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = reference.trim();
    if (!cleaned) {
      setError('Please enter your AWB tracking number or order ID.');
      return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    const res = await lookupShipment(mode === 'awb' ? { awb: cleaned } : { orderId: cleaned });
    setResult(res);
    setLoading(false);
  };

  return (
    <PageTransition>
      <section className="dt-section">
        <div className="dt-container-narrow">
          <div className="text-center">
            <span className="dt-eyebrow justify-center">
              <Truck className="h-3.5 w-3.5" />
              Delhivery &amp; Shiprocket
            </span>
            <HeadlineReveal
              text="Track Your Order"
              className="mt-3 font-display text-[length:var(--text-4xl)] font-medium"
            />
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              As soon as your parcel is picked up from our Lucknow studio, you&apos;ll receive a
              tracking link via email and WhatsApp. Enter your tracking reference below once live
              Shiprocket lookup is connected.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)] sm:p-9">
            <div className="mb-5 flex gap-2 rounded-full bg-[var(--color-cream-warm)] p-1">
              <button
                type="button"
                onClick={() => setMode('awb')}
                className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  mode === 'awb'
                    ? 'bg-[var(--color-charcoal)] text-white'
                    : 'text-[var(--color-ink-muted)]'
                }`}
              >
                AWB Number
              </button>
              <button
                type="button"
                onClick={() => setMode('orderId')}
                className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  mode === 'orderId'
                    ? 'bg-[var(--color-charcoal)] text-white'
                    : 'text-[var(--color-ink-muted)]'
                }`}
              >
                Order ID
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="track-input"
                  className="block text-xs font-semibold tracking-[0.08em] uppercase"
                >
                  {mode === 'awb' ? 'AWB Tracking Number' : 'Order ID'}
                </label>
                <input
                  id="track-input"
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder={mode === 'awb' ? 'Enter Shiprocket AWB number' : 'Enter order ID'}
                  className="mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-cream)] px-4 py-3.5 text-sm focus:border-[var(--color-pink)] focus:outline-none"
                />
                {error && <p className="mt-1.5 text-xs text-[var(--color-orange)]">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="dt-btn dt-btn-primary w-full disabled:opacity-60"
              >
                <PackageSearch className="h-4 w-4" />
                {loading ? 'Checking…' : 'Check Shipment Status'}
              </button>
            </form>

            {/* Honest integration status — NEVER fabricates tracking info */}
            {result && (
              <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-yellow)] bg-[var(--color-yellow-soft)] p-5 text-sm">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9e6900]" />
                  <div>
                    <p className="font-semibold text-[var(--color-charcoal)]">
                      {result.configured
                        ? result.error || 'Tracking Response Received'
                        : 'Live Shiprocket Tracking Not Yet Connected'}
                    </p>
                    <p className="mt-1.5 leading-relaxed text-[var(--color-ink-muted)]">
                      {result.message ||
                        result.error ||
                        'We never display simulated tracking statuses. Please use the email/WhatsApp link sent at dispatch.'}
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi driPtee Studio! Could you please help me track my order (${reference.trim()})?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-pink)] underline underline-offset-4"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Ask Studio Concierge on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 border-t border-[var(--color-border)] pt-5 text-xs leading-relaxed text-[var(--color-ink-subtle)]">
              <p>
                <strong>Typical Timelines:</strong> Ready-to-ship orders dispatch in{' '}
                {BRAND.shipping.readyToShipDispatch}; metros receive parcels in{' '}
                {BRAND.shipping.metroDelivery} and rest of India in{' '}
                {BRAND.shipping.restOfIndiaDelivery}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
