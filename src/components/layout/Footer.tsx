import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/config/brand';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-cream)]">
      {/* Subtle brand repeating craft doodle band */}
      <div className="dt-pattern-strip h-14 w-full opacity-95 sm:h-16" aria-hidden="true" />

      <div className="dt-container pt-14 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={BRAND.logos.sticker}
                alt="driPtee Studio"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 font-display text-xl text-[var(--color-peach)]">
              {BRAND.tagline}.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-cream)]/75">
              {BRAND.hero.subtext}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={BRAND.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[var(--color-pink)] hover:bg-[var(--color-pink)]"
              >
                <Instagram className="h-3.5 w-3.5" />
                {BRAND.contact.instagramHandle}
              </a>
              <a
                href={buildWhatsAppUrl('Hi driPtee Studio! I would love to enquire about your pieces.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[var(--color-yellow)] hover:bg-[var(--color-yellow)] hover:text-[var(--color-charcoal)]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Studio
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--color-peach)] uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/collections/all" className="hover:text-[var(--color-yellow)]">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/collections/table-linens" className="hover:text-[var(--color-yellow)]">
                  Table Linens
                </Link>
              </li>
              <li>
                <Link to="/collections/cushions" className="hover:text-[var(--color-yellow)]">
                  Cushions
                </Link>
              </li>
              <li>
                <Link to="/collections/resin-wood-decor" className="hover:text-[var(--color-yellow)]">
                  Resin &amp; Wood Décor
                </Link>
              </li>
              <li>
                <Link to="/collections/coasters" className="hover:text-[var(--color-yellow)]">
                  Coasters
                </Link>
              </li>
              <li>
                <Link to="/collections/lighting" className="hover:text-[var(--color-yellow)]">
                  Lighting
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Info Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--color-peach)] uppercase">
              Studio &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/pages/our-story" className="hover:text-[var(--color-yellow)]">
                  About Us / Our Story
                </Link>
              </li>
              <li>
                <Link to="/pages/work-with-us" className="hover:text-[var(--color-yellow)]">
                  Custom &amp; Corporate Gifting
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[var(--color-yellow)]">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--color-yellow)]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping" className="hover:text-[var(--color-yellow)]">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link to="/policies/returns" className="hover:text-[var(--color-yellow)]">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="hover:text-[var(--color-yellow)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-[var(--color-yellow)]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Address Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[var(--color-peach)] uppercase">
              Visit / Reach Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-orange)]" />
                <address className="not-italic leading-relaxed">
                  {BRAND.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={`mailto:${BRAND.contact.email}`}
                className="flex items-center gap-2.5 hover:text-[var(--color-yellow)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-orange)]" />
                {BRAND.contact.email}
              </a>
              <a
                href={buildWhatsAppUrl('Hi driPtee Studio!')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[var(--color-yellow)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[var(--color-orange)]" />
                {BRAND.contact.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {year} driPtee Studio. Handcrafted with warmth in Lucknow, India.</p>
          <p className="flex items-center gap-2">
            <span>Payments powered via Shopify Checkout (Razorpay ready)</span>
            <span className="opacity-40">•</span>
            <span>Ships with Delhivery &amp; Shiprocket</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
