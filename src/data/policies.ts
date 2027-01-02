/**
 * Care Instructions, Trust Strip, Story Copy & Policy Content
 * Transcribed directly from:
 * - care instruction shipping .pdf
 * - homepage blocks.pdf
 * - About us.pdf
 * - Shipping & Delivery Policy.pdf
 */

export const TRUST_STRIP_ITEMS = [
  {
    id: 'handmade',
    title: 'Handmade on Order',
    body: 'Small-batch pieces crafted in India—no two swirls or brushstrokes are identical.',
    accent: 'pink' as const,
  },
  {
    id: 'packaging',
    title: 'Break-Proof Packaging',
    body: 'Multi-layer protective boxing engineered for safe pan-India transit.',
    accent: 'orange' as const,
  },
  {
    id: 'prepaid',
    title: 'Prepaid Perks',
    body: 'Extra 5% off and priority dispatch on UPI/Card orders.',
    accent: 'yellow' as const,
  },
  {
    id: 'concierge',
    title: 'Studio Concierge',
    body: 'Need help matching colors to your room? Chat with us on WhatsApp before ordering.',
    accent: 'pink' as const,
  },
];

export const CARE_INSTRUCTIONS = {
  textiles: {
    heading: 'Hand-Painted & Block-Printed Textiles',
    appliesTo: 'For Timeless Bloom, Gulaboo Baithak table linen sets, and cushion covers',
    items: [
      {
        label: 'Wash',
        text: 'Gentle hand-wash separately in cold water using a mild liquid detergent. Avoid soaking for long periods.',
      },
      {
        label: 'Do Not',
        text: 'Do not bleach, wring aggressively, or machine-tumble dry, as harsh agitation can fade natural pigments and distress delicate block/hand-painted detailing.',
      },
      {
        label: 'Dry',
        text: 'Line dry in the shade inside-out to keep colors vibrant and prevent sun-bleaching.',
      },
      {
        label: 'Iron',
        text: 'Iron on a medium-low setting on the reverse side (or place a thin cotton cloth over painted motifs before pressing).',
      },
      {
        label: 'Spot Care',
        text: 'Blot spills immediately with a clean, damp cloth instead of rubbing.',
      },
    ],
  },
  'wood-resin': {
    heading: 'Handcrafted Wood & Resin Decor',
    appliesTo: 'For Sunlit Botanica, Ocean Resin Platters, Floral Coasters, and Wood-Resin Lamps',
    items: [
      {
        label: 'Clean',
        text: 'Wipe gently with a soft, slightly damp microfiber cloth, then buff dry immediately with a clean cloth.',
      },
      {
        label: 'Heat & Moisture',
        text: 'Safe for warm mugs and dry snacks, but avoid placing boiling-hot pans, direct flames, or standing water directly on the surface for prolonged periods.',
      },
      {
        label: 'Do Not',
        text: 'Not dishwasher, microwave, or oven safe. Never submerge in water or use harsh chemical cleaners, alcohol sprays, or abrasive scrubbers (these dull the satin-matte finish and scratch resin).',
      },
      {
        label: 'Sunlight & Storage',
        text: 'Keep away from prolonged direct sunlight to prevent natural yellowing of clear resin and drying of raw wood edges. Store flat.',
      },
      {
        label: 'Wood Conditioning (Optional)',
        text: 'Occasionally rub a drop of food-safe mineral oil or coconut oil onto the raw wooden edges with a soft cloth to keep the grain nourished.',
      },
    ],
  },
} as const;

export const PRODUCT_SHIPPING_SNIPPET = [
  {
    label: 'Dispatch',
    text: 'Ships within 2–4 business days from Lucknow (7–10 days for custom orders).',
  },
  {
    label: 'Delivery',
    text: '3–5 days for metros; 5–8 days across India.',
  },
  {
    label: 'Shipping',
    text: 'Free shipping on prepaid orders above ₹1,999 (₹99 flat below ₹1,999).',
  },
  {
    label: 'Safe Delivery Guarantee',
    text: 'Multi-layer protective packaging. Please record a quick unboxing video upon delivery for transit-damage support within 24 hours.',
  },
];

export const SHIPPING_POLICY_SECTIONS = [
  {
    heading: 'Order Processing & Dispatch',
    points: [
      'Ready-to-ship pieces are dispatched within 2–4 business days of order confirmation.',
      'Made-to-order or custom pieces require 7–10 business days for crafting, curing, and finishing before dispatch.',
    ],
  },
  {
    heading: 'Estimated Delivery Timelines',
    intro: 'Once dispatched via our trusted courier partners (Delhivery and Shiprocket), delivery typically takes:',
    points: [
      'Metro Cities: 3–5 business days',
      'Rest of India: 5–8 business days (Festive seasons, weather disruptions, or remote pin codes may occasionally add 1–2 days to transit.)',
    ],
  },
  {
    heading: 'Shipping Charges',
    points: [
      'Complimentary shipping on prepaid orders above ₹1,999.',
      'A flat shipping fee of ₹99 applies to orders below ₹1,999.',
    ],
  },
  {
    heading: 'Order Tracking',
    points: [
      'As soon as your parcel is picked up, you will receive a tracking link via email and WhatsApp so you can follow its journey to your doorstep.',
    ],
  },
  {
    heading: 'Packaging & Safe Transit',
    points: [
      'All wood-resin platters, lamps, and fragile items are multi-layered in protective cushioning and sturdy corrugated boxes. Please inspect the outer parcel upon delivery.',
    ],
  },
  {
    heading: 'Damages & Mandatory Unboxing Video',
    points: [
      'In the rare event your order arrives damaged in transit, please record a continuous, unedited unboxing video starting before the outer seal is broken, and share it with us on WhatsApp or email within 24 hours of delivery. Claims without a clear unboxing video cannot be processed.',
    ],
  },
  {
    heading: 'Address Accuracy & Failed Deliveries (RTO)',
    points: [
      'Please double-check your pin code, phone number, and complete address at checkout. If a parcel is returned to us due to an incorrect address or repeated non-availability at the doorstep, re-shipping charges will apply.',
    ],
  },
];

export const OUR_STORY_CONTENT = {
  originHeading: 'Born at a Dining Table. Built for Bold Indian Homes.',
  originBody:
    'Mass-produced decor makes every living room look like a showroom catalog. At driPtee Studio, we create collectible, handcrafted home accents designed to give your space a distinct point of view. Our studio pairs unexpected mediums—hand-painted fabrics, high-gloss resin, and Teak wood—to turn everyday objects into conversation starters. Whether you are setting up your first home together, refreshing a living space, or looking for a standout festive gift, every piece from our studio is built to spark joy.',
  founderQuote:
    "As a textile designer, I've always been obsessed with how color, texture, and pattern completely shift the energy of a room. driPtee Studio began at home alongside my mom, driven by a simple belief: your home shouldn't look like anyone else's. Every piece we send out is made with intention—blending bold artistry with everyday warmth to help you build your happy place.",
  founderAttribution: '— Deepti Saxena, Founder & Lead Designer',
  mediumsHeading: 'Three Mediums. Endless Character.',
  mediumsSub:
    'Because every item is made by hand in small batches, no two pieces will ever have the exact same swirl, grain, or brushstroke.',
  mediums: [
    {
      title: 'Hand-Painted Textiles',
      body: "Drawing directly from Deepti's background in textile design, our fabrics are treated as canvases. From dining linens to heritage-inspired poly linen cushions, every motif is painted by hand, celebrating organic variations that machine prints can never replicate.",
      missingPhotoLabel: 'Close-up of hand-painted botanical/heritage fabric (photo slot optional — add macro shot)',
      fallbackImage: '/assets/banners/mobile-1.webp',
      gallery: [
        { src: '/assets/banners/mobile-1.webp', alt: 'Hand-painted botanical lotus textile detail' },
      ],
    },
    {
      title: 'Bespoke Resin Art',
      body: 'Poured in layers and cured with precision, our resin work captures movement, depth, and vibrant color—turning functional platters into luminous centerpieces.',
      missingPhotoLabel: 'Close-up of resin inlay',
      fallbackImage: '/assets/banners/mobile-2.webp',
      gallery: [
        { src: '/assets/banners/mobile-2.webp', alt: 'Hand-poured glossy resin platter catching warm light' },
      ],
    },
    {
      title: 'Teak Wood',
      body: 'Every great piece needs a strong foundation. We work with responsibly sourced, finely finished teak wood that grounds our vibrant pigments and ensures long-term durability in Indian climates.',
      missingPhotoLabel: 'Raw and finished Teak wood base detail',
      fallbackImage: '/assets/story/teak-wood-grain.webp',
      gallery: [
        { src: '/assets/story/teak-wood-grain.webp', alt: 'Natural teak wood log cross-section showing organic grain rings' },
        { src: '/assets/story/teak-wood-raw.webp', alt: 'Raw stacked teak wood timber slices with warm natural tones' },
      ],
    },
  ],
  philosophyHeading: 'Bold Forms. Honest Materials. Zero Shortcuts.',
  philosophyIntro:
    "We don't follow fleeting micro-trends; we create statement pieces with lasting visual weight. Our design language is built on three core pillars:",
  pillars: [
    {
      num: '01',
      title: 'The Power of Contrast',
      body: 'We love tension in materials—pairing the organic, raw grain of Teak wood with the sleek, glass-like depth of poured resin and the tactile softness of hand-painted textiles.',
      accent: 'pink' as const,
    },
    {
      num: '02',
      title: 'Unapologetic Color & Playfulness',
      body: 'Neutral minimalism has its place, but real homes need soul. We use rich pigments, expressive brushstrokes, and modern silhouettes that bring energy into a room without overwhelming it.',
      accent: 'orange' as const,
    },
    {
      num: '03',
      title: 'Functional Artistry',
      body: "A tray, platter, or wall piece shouldn't just sit behind glass. Every driPtee creation is sealed, finished, and tested to handle real hosting, daily rituals, and Indian conditions—without losing its gallery-grade finish.",
      accent: 'yellow' as const,
    },
  ],
};

export const WORK_WITH_US_CONTENT = {
  heading: "Let's Create Something Extraordinary Together",
  intro:
    'Whether you are designing a single room, curating a retail store, or looking to build a career in craft and design, there is a place for you in the driPtee ecosystem.',
  track1: {
    title:
      'Custom Commissions & Wedding/Festive Gifting, Wholesale, Retail & Interior Trade Partners',
    note: 'Custom orders require a 50% advance deposit and 10–14 days production lead time.',
    ctaLabel: 'Chat on WhatsApp for Custom Orders',
  },
  track2: {
    title: 'Careers & Artisan Collaborations',
    body: 'We are always looking for sharp minds and skilled hands. Whether you are a traditional artisan, a surface pattern designer, a content creator who loves visual storytelling, or an operations pro who thrives in fast-paced DTC brands—we want to hear from you.',
    ctaLabel: 'Send Your Portfolio or Say Hello',
  },
};
