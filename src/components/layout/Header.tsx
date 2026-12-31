import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND } from '@/config/brand';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  { label: 'Shop All', to: '/collections/all' },
  { label: 'Table Linens', to: '/collections/table-linens' },
  { label: 'Cushions', to: '/collections/cushions' },
  { label: 'Resin & Wood', to: '/collections/resin-wood-decor' },
  { label: 'Custom & Gifting', to: '/pages/work-with-us' },
  { label: 'Our Story', to: '/pages/our-story' },
];

export function Header() {
  const { totalItems, openDrawer, lastAddedAt } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <>
      {/* Brand Announcement Bar */}
      <div className="relative z-40 flex h-[var(--announcement-height)] items-center justify-center overflow-hidden bg-[var(--color-pink)] px-4 text-center text-[11px] font-medium tracking-[0.08em] text-[#fffdf9] uppercase sm:text-xs">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <span>Free shipping on prepaid orders above ₹1,999</span>
          <span className="hidden opacity-60 sm:inline">•</span>
          <span className="hidden sm:inline">Extra 5% off on UPI / Card prepaid orders</span>
          <span className="hidden opacity-60 lg:inline">•</span>
          <span className="hidden lg:inline">Handcrafted in small batches in Lucknow</span>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={`sticky top-0 z-30 w-full transition-all duration-300 ${
          scrolled || !isHome
            ? 'border-b border-[var(--color-border)] bg-[var(--color-cream)]/95 shadow-[0_6px_24px_rgba(30,30,30,0.05)] backdrop-blur-md'
            : 'border-b border-transparent bg-[var(--color-cream)]/92 backdrop-blur-sm'
        }`}
      >
        <div className="dt-container flex h-[var(--header-height)] items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-pink)] hover:text-[var(--color-pink)] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Left nav links (desktop) */}
          <nav aria-label="Primary left" className="hidden flex-1 items-center gap-6 lg:flex">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `group relative py-1 text-[13px] font-medium tracking-[0.03em] transition-colors ${
                    isActive
                      ? 'text-[var(--color-pink)]'
                      : 'text-[var(--color-charcoal)] hover:text-[var(--color-pink)]'
                  }`
                }
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[var(--color-pink)] transition-transform duration-300 group-hover:scale-x-100" />
              </NavLink>
            ))}
          </nav>

          {/* Centered Brand Mark */}
          <Link
            to="/"
            aria-label="driPtee Studio home"
            className="flex shrink-0 items-center gap-2.5 transition-transform duration-300 hover:scale-[1.03]"
          >
            <img
              src={BRAND.logos.sticker}
              alt="driPtee Studio"
              className="h-11 w-auto object-contain sm:h-12"
            />
            <span className="hidden font-display text-lg font-semibold tracking-tight text-[var(--color-charcoal)] sm:inline lg:hidden xl:inline">
              Studio
            </span>
          </Link>

          {/* Right nav links + Cart */}
          <div className="flex flex-1 items-center justify-end gap-5">
            <nav aria-label="Primary right" className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.slice(3).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `group relative py-1 text-[13px] font-medium tracking-[0.03em] transition-colors ${
                      isActive
                        ? 'text-[var(--color-pink)]'
                        : 'text-[var(--color-charcoal)] hover:text-[var(--color-pink)]'
                    }`
                  }
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[var(--color-pink)] transition-transform duration-300 group-hover:scale-x-100" />
                </NavLink>
              ))}
            </nav>

            <motion.button
              type="button"
              key={lastAddedAt ?? 'bag'}
              onClick={openDrawer}
              aria-label={`Open shopping bag (${totalItems} items)`}
              initial={lastAddedAt && !prefersReduced ? { scale: 1 } : false}
              animate={lastAddedAt && !prefersReduced ? { scale: [1, 1.18, 0.96, 1] } : undefined}
              transition={{ duration: 0.45 }}
              className="relative flex h-10 items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-sm font-semibold text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-pink)] hover:bg-[var(--color-pink-soft)] hover:text-[var(--color-pink)]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden text-xs uppercase tracking-[0.08em] sm:inline">Bag</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--color-pink)] px-1 text-[11px] font-bold text-[#fffdf9]">
                {totalItems}
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[var(--color-charcoal)]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 bottom-0 left-0 z-50 flex w-[84vw] max-w-sm flex-col bg-[var(--color-cream)] shadow-[var(--shadow-drawer)]"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
                <img src={BRAND.logos.sticker} alt="driPtee Studio" className="h-11 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-charcoal)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 font-display text-xl transition-colors ${
                        isActive
                          ? 'bg-[var(--color-pink-soft)] text-[var(--color-pink)]'
                          : 'text-[var(--color-charcoal)] hover:bg-[var(--color-peach-light)]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="my-4 h-px bg-[var(--color-border)]" />
                <Link
                  to="/collections/coasters"
                  className="rounded-lg px-4 py-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  Coasters
                </Link>
                <Link
                  to="/collections/lighting"
                  className="rounded-lg px-4 py-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  Lighting
                </Link>
                <Link
                  to="/track-order"
                  className="rounded-lg px-4 py-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  Track Order
                </Link>
                <Link
                  to="/contact"
                  className="rounded-lg px-4 py-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-pink)]"
                >
                  Contact Us
                </Link>
              </nav>
              <div className="border-t border-[var(--color-border)] bg-[var(--color-peach-tint)] p-5">
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">{BRAND.tagline}</p>
                <p className="mt-1 text-xs text-[var(--color-ink-subtle)]">
                  WhatsApp: {BRAND.contact.whatsappDisplay}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
