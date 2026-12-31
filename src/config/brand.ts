/**
 * Official driPtee Studio brand configuration & contact details.
 * Source of truth: Brand Colors & Fonts-2.pdf, homepage blocks.pdf, About us.pdf,
 * Shipping & Delivery Policy.pdf, care instruction shipping .pdf.
 */
export const BRAND = {
  name: 'driPtee Studio',
  shortName: 'driPtee',
  tagline: 'Made Just For You',
  bagTagline: 'Curated for your happy spaces.',
  founder: 'Deepti Saxena',
  founderRole: 'Founder & Lead Designer',

  hero: {
    headline: 'Art You Live With. Spaces That Feel Like You.',
    subtext:
      'Thoughtfully designed, handcrafted pieces that bring colour, character and warmth into everyday spaces.',
    primaryCta: { label: 'Shop New Arrivals', to: '/collections/all' },
    secondaryCta: { label: 'Custom & Gifting Orders', to: '/pages/work-with-us' },
  },

  introStrip: {
    copy: 'Founded by textile designer Deepti Saxena and handcrafted alongside her mother, driPtee Studio blends bold contemporary art with Indian craftsmanship. No mass production—just small-batch statement pieces made to order.',
    ctaLabel: 'Read Our Story',
    ctaTo: '/pages/our-story',
  },

  contact: {
    email: 'dripteestudio@gmail.com',
    whatsappRaw: '917987148768',
    whatsappDisplay: '+91 7987148768',
    instagramHandle: '@_driptee._',
    instagramUrl:
      'https://www.instagram.com/_driptee._?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==',
    addressLines: [
      '216, 2nd floor, Surya Enclave Apartment,',
      'Sector 12 Indira Nagar, Opposite to PNB,',
      'Lucknow, Uttar Pradesh – 226016',
    ],
    city: 'Lucknow, India',
  },

  shipping: {
    freeThresholdInr: 1999,
    flatFeeInr: 99,
    readyToShipDispatch: '2–4 business days',
    customDispatch: '7–10 business days',
    customWorkWithUsNote: '10–14 days production lead time & 50% advance deposit',
    metroDelivery: '3–5 business days',
    restOfIndiaDelivery: '5–8 business days',
    couriers: 'Delhivery and Shiprocket',
    damageWindowHours: 24,
  },

  logos: {
    mainSquare: '/assets/brand/main-logo.png',
    sticker: '/assets/brand/logo-sticker.png',
    brandLook: '/assets/brand/brand-look.webp',
    patternBand: '/assets/brand/craft-pattern-band.webp',
  },

  doodles: {
    swatches: '/assets/brand/doodle-swatches.png',
    candle: '/assets/brand/doodle-candle.png',
    lamp: '/assets/brand/doodle-lamp.png',
    brushes: '/assets/brand/doodle-brushes.png',
    handCraft: '/assets/brand/doodle-hand-craft.png',
    frame: '/assets/brand/doodle-frame.png',
    cushions: '/assets/brand/doodle-cushions.png',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.contact.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
