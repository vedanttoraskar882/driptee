import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * driPtee Studio — Organic Liquid Animated Background
 *
 * STRICT BRAND PALETTE (zero foreign hues, zero filters on product photos):
 * - Pink:          #ED1162
 * - Orange:        #EF4523
 * - Yellow:        #FBAC18
 * - Peach:         #FDD1B0
 * - Warm Off-White:#FFFDF9
 * - Charcoal:      #1E1E1E (foreground typography only)
 *
 * Uses pure lightweight SVG cubic-Bezier path morphing (matched command counts
 * for seamless interpolation), subtle CSS organic drift, and gentle GSAP
 * ScrollTrigger depth parallax. Respects `prefers-reduced-motion`.
 */

// ─── Matched-command cubic-Bezier organic silhouettes (viewBox 0 0 1440 860) ───

// Large sweeping Pink liquid form — right side behind editorial showcase
const PINK_RIGHT_MORPH = [
  'M860,60 C1020,-20 1245,45 1375,185 C1505,325 1475,540 1355,675 C1235,810 1015,825 890,715 C765,605 700,455 725,310 C750,165 700,140 860,60 Z',
  'M905,35 C1075,-15 1280,80 1395,220 C1510,360 1445,585 1315,705 C1185,825 970,800 845,685 C720,570 725,405 760,260 C795,115 735,85 905,35 Z',
  'M835,85 C990,-10 1225,20 1360,160 C1495,300 1495,525 1380,665 C1265,805 1045,845 910,730 C775,615 685,480 715,325 C745,170 680,180 835,85 Z',
  'M860,60 C1020,-20 1245,45 1375,185 C1505,325 1475,540 1355,675 C1235,810 1015,825 890,715 C765,605 700,455 725,310 C750,165 700,140 860,60 Z',
].join(';');

// Lower-left sculptural Pink liquid lobe framing whitespace
const PINK_LEFT_MORPH = [
  'M-110,640 C-35,545 105,530 195,590 C285,650 325,755 255,835 C185,915 15,935 -95,865 C-205,795 -185,735 -110,640 Z',
  'M-85,615 C0,520 135,545 215,615 C295,685 310,780 230,855 C150,930 -10,925 -115,845 C-220,765 -170,710 -85,615 Z',
  'M-125,660 C-50,560 90,515 180,585 C270,655 340,745 265,845 C190,945 25,920 -80,855 C-185,790 -200,760 -125,660 Z',
  'M-110,640 C-35,545 105,530 195,590 C285,650 325,755 255,835 C185,915 15,935 -95,865 C-205,795 -185,735 -110,640 Z',
].join(';');

// Warm Orange organic wave sweeping across lower-right
const ORANGE_MORPH = [
  'M780,590 C875,495 1035,505 1135,565 C1235,625 1335,615 1395,705 C1455,795 1375,905 1190,910 C1005,915 795,885 735,795 C675,705 685,685 780,590 Z',
  'M755,610 C860,515 1015,490 1130,545 C1245,600 1355,640 1405,725 C1455,810 1345,915 1165,915 C985,915 770,865 715,780 C660,695 650,705 755,610 Z',
  'M805,575 C905,490 1065,525 1155,585 C1245,645 1315,605 1385,695 C1455,785 1385,895 1205,905 C1025,915 815,895 750,805 C685,715 705,660 805,575 Z',
  'M780,590 C875,495 1035,505 1135,565 C1235,625 1335,615 1395,705 C1455,795 1375,905 1190,910 C1005,915 795,885 735,795 C675,705 685,685 780,590 Z',
].join(';');

// Radiant Yellow liquid puddle bridging top-right & mid canvas
const YELLOW_MORPH = [
  'M640,-45 C755,-95 915,-55 965,55 C1015,165 935,285 835,335 C735,385 600,340 550,240 C500,140 525,5 640,-45 Z',
  'M665,-55 C785,-90 935,-25 975,85 C1015,195 920,300 810,340 C700,380 575,320 535,215 C495,110 545,-20 665,-55 Z',
  'M615,-30 C735,-100 895,-60 955,40 C1015,140 945,270 850,330 C755,390 615,355 560,255 C505,155 495,40 615,-30 Z',
  'M640,-45 C755,-95 915,-55 965,55 C1015,165 935,285 835,335 C735,385 600,340 550,240 C500,140 525,5 640,-45 Z',
].join(';');

// Soft translucent Peach depth wash — left-top organic halo
const PEACH_WASH_MORPH = [
  'M-140,-80 C65,-135 280,-65 375,75 C470,215 410,415 265,475 C120,535 -95,495 -180,355 C-265,215 -345,-25 -140,-80 Z',
  'M-110,-95 C95,-125 305,-40 390,105 C475,250 385,435 240,485 C95,535 -115,475 -195,335 C-275,195 -315,-65 -110,-95 Z',
  'M-160,-60 C45,-145 255,-75 355,60 C455,195 425,400 280,465 C135,530 -75,510 -165,375 C-255,240 -365,25 -160,-60 Z',
  'M-140,-80 C65,-135 280,-65 375,75 C470,215 410,415 265,475 C120,535 -95,495 -180,355 C-265,215 -345,-25 -140,-80 Z',
].join(';');

// Deep soft translucent resin overlap shape — right center
const DEPTH_OVERLAP_MORPH = [
  'M1030,190 C1165,120 1330,185 1390,320 C1450,455 1380,610 1240,665 C1100,720 945,650 890,515 C835,380 895,260 1030,190 Z',
  'M1060,175 C1195,125 1345,210 1395,345 C1445,480 1355,625 1215,670 C1075,715 925,630 880,490 C835,350 925,225 1060,175 Z',
  'M1005,210 C1140,115 1315,170 1380,305 C1445,440 1395,595 1260,660 C1125,725 960,665 900,530 C840,395 870,305 1005,210 Z',
  'M1030,190 C1165,120 1330,185 1390,320 C1450,455 1380,610 1240,665 C1100,720 945,650 890,515 C835,380 895,260 1030,190 Z',
].join(';');

// Compact mobile-friendly Pink + Yellow blobs (fewer paths for silky mobile performance)
const MOBILE_TOP_MORPH = [
  'M120,-70 C245,-105 390,-45 430,75 C470,195 395,305 280,330 C165,355 55,280 25,165 C-5,50 -5,-35 120,-70 Z',
  'M145,-80 C270,-95 405,-20 435,95 C465,210 380,315 260,335 C140,355 40,265 15,150 C-10,35 20,-65 145,-80 Z',
  'M120,-70 C245,-105 390,-45 430,75 C470,195 395,305 280,330 C165,355 55,280 25,165 C-5,50 -5,-35 120,-70 Z',
].join(';');

const MOBILE_BOTTOM_MORPH = [
  'M-80,640 C20,565 170,560 270,625 C370,690 435,795 360,885 C285,975 95,975 -20,910 C-135,845 -180,715 -80,640 Z',
  'M-60,620 C45,545 190,575 285,645 C380,715 415,820 335,895 C255,970 75,965 -35,890 C-145,815 -165,695 -60,620 Z',
  'M-80,640 C20,565 170,560 270,625 C370,690 435,795 360,885 C285,975 95,975 -20,910 C-135,845 -180,715 -80,640 Z',
].join(';');

export function OrganicLiquidBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Gentle GSAP ScrollTrigger depth parallax (desktop/tablet only, respects reduced motion)
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const layers = containerRef.current?.querySelectorAll<HTMLElement>('[data-liquid-depth]');
        if (!layers) return;
        layers.forEach((layer) => {
          const depth = Number(layer.dataset.liquidDepth || '0');
          gsap.to(layer, {
            y: depth,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ backgroundColor: '#FFFDF9' }}
    >
      {/* Layer 1: Soft Warm Off-White & Subtle Peach Ambient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 14% 18%, rgba(253, 209, 176, 0.36) 0%, rgba(255, 253, 249, 0) 68%), radial-gradient(ellipse 60% 65% at 86% 78%, rgba(253, 209, 176, 0.30) 0%, rgba(255, 253, 249, 0) 66%)',
        }}
      />

      {/* DESKTOP & TABLET (md+): Full 5-layer organic liquid artwork */}
      <svg
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        className="hidden h-full w-full md:block"
      >
        <defs>
          {/* Controlled soft blur ONLY for deep atmospheric glow layer */}
          <filter id="dt-liquid-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="20" />
          </filter>

          {/* Subtle liquid edge smoothing for mid overlap layer */}
          <filter id="dt-liquid-velvet" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="6" />
          </filter>

          {/* Brand-only organic gradients */}
          <linearGradient id="dt-grad-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ED1162" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#EF4523" stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id="dt-grad-orange" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EF4523" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FBAC18" stopOpacity="0.82" />
          </linearGradient>

          <linearGradient id="dt-grad-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBAC18" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FDD1B0" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        {/* Layer 1b: Translucent Peach Depth Halo (top-left framing headline airiness) */}
        <g data-liquid-depth="-22" className="dt-liquid-drift-slow">
          <path
            d="M-140,-80 C65,-135 280,-65 375,75 C470,215 410,415 265,475 C120,535 -95,495 -180,355 C-265,215 -345,-25 -140,-80 Z"
            fill="#FDD1B0"
            opacity="0.58"
            filter="url(#dt-liquid-soft)"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={PEACH_WASH_MORPH}
                dur="24s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 3a: Radiant Yellow Flowing Liquid Shape (top-center-right) */}
        <g data-liquid-depth="34" transform="translate(88 0)" className="dt-liquid-drift-alt">
          <path
            d="M640,-45 C755,-95 915,-55 965,55 C1015,165 935,285 835,335 C735,385 600,340 550,240 C500,140 525,5 640,-45 Z"
            fill="url(#dt-grad-yellow)"
            opacity="0.88"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={YELLOW_MORPH}
                dur="21s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 2a: Primary Sweeping Pink Liquid Form (right canvas) */}
        <g data-liquid-depth="-38" transform="translate(92 0)" className="dt-liquid-drift-main">
          <path
            d="M860,60 C1020,-20 1245,45 1375,185 C1505,325 1475,540 1355,675 C1235,810 1015,825 890,715 C765,605 700,455 725,310 C750,165 700,140 860,60 Z"
            fill="url(#dt-grad-pink)"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={PINK_RIGHT_MORPH}
                dur="19s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 3b: Warm Orange Organic Wave (lower-right) */}
        <g data-liquid-depth="28" transform="translate(82 0)" className="dt-liquid-drift-orange hidden lg:block">
          <path
            d="M780,590 C875,495 1035,505 1135,565 C1235,625 1335,615 1395,705 C1455,795 1375,905 1190,910 C1005,915 795,885 735,795 C675,705 685,685 780,590 Z"
            fill="url(#dt-grad-orange)"
            opacity="0.82"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={ORANGE_MORPH}
                dur="16s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 4: Translucent Overlapping Depth Pour (creates luminous layered glass feel) */}
        <g data-liquid-depth="-18" transform="translate(88 0)" className="dt-liquid-drift-alt hidden lg:block">
          <path
            d="M1030,190 C1165,120 1330,185 1390,320 C1450,455 1380,610 1240,665 C1100,720 945,650 890,515 C835,380 895,260 1030,190 Z"
            fill="#FDD1B0"
            opacity="0.34"
            filter="url(#dt-liquid-velvet)"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={DEPTH_OVERLAP_MORPH}
                dur="23s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 2b: Playful Lower-Left Pink Liquid Lobe */}
        <g data-liquid-depth="20" className="dt-liquid-drift-slow">
          <path
            d="M-110,640 C-35,545 105,530 195,590 C285,650 325,755 255,835 C185,915 15,935 -95,865 C-205,795 -185,735 -110,640 Z"
            fill="#ED1162"
            opacity="0.22"
          >
            {!reducedMotion && (
              <animate
                attributeName="d"
                values={PINK_LEFT_MORPH}
                dur="22s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
              />
            )}
          </path>
        </g>

        {/* Layer 5: Delicate Flowing Artistic Curves & Small Liquid Droplets (desktop only) */}
        <g className="hidden lg:block" fill="none" strokeLinecap="round">
          <path
            d="M520,120 C595,215 615,370 535,485 C465,585 450,690 545,790"
            stroke="#ED1162"
            strokeWidth="1.6"
            opacity="0.26"
            className="dt-liquid-drift-ribbon"
          />
          <path
            d="M625,745 C725,655 835,695 925,630"
            stroke="#EF4523"
            strokeWidth="1.8"
            opacity="0.34"
            className="dt-liquid-drift-slow"
          />
          <path
            d="M1180,32 C1260,85 1350,65 1435,145"
            stroke="#FBAC18"
            strokeWidth="2.2"
            opacity="0.55"
          />
        </g>

        {/* Small tactile pigment drops */}
        <g className="hidden lg:block">
          <circle cx="578" cy="392" r="9" fill="#FBAC18" opacity="0.82" className="dt-liquid-drift-alt" />
          <circle cx="614" cy="416" r="5" fill="#EF4523" opacity="0.72" className="dt-liquid-drift-slow" />
          <circle cx="385" cy="112" r="6" fill="#ED1162" opacity="0.45" className="dt-liquid-drift-main" />
          <circle cx="325" cy="705" r="7" fill="#FBAC18" opacity="0.75" className="dt-liquid-drift-orange" />
        </g>
      </svg>

      {/* MOBILE (<md): Lightweight 3-layer organic liquid composition */}
      <svg
        viewBox="0 0 430 860"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full md:hidden"
      >
        <defs>
          <linearGradient id="dt-grad-mob-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBAC18" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FDD1B0" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="dt-grad-mob-bot" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ED1162" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#EF4523" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        <path
          d="M120,-70 C245,-105 390,-45 430,75 C470,195 395,305 280,330 C165,355 55,280 25,165 C-5,50 -5,-35 120,-70 Z"
          fill="url(#dt-grad-mob-top)"
          className="dt-liquid-drift-slow"
        >
          {!reducedMotion && (
            <animate
              attributeName="d"
              values={MOBILE_TOP_MORPH}
              dur="18s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
            />
          )}
        </path>

        <path
          d="M-80,640 C20,565 170,560 270,625 C370,690 435,795 360,885 C285,975 95,975 -20,910 C-135,845 -180,715 -80,640 Z"
          fill="url(#dt-grad-mob-bot)"
          className="dt-liquid-drift-mobile"
        >
          {!reducedMotion && (
            <animate
              attributeName="d"
              values={MOBILE_BOTTOM_MORPH}
              dur="16s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95"
            />
          )}
        </path>

        <circle cx="360" cy="495" r="28" fill="#FBAC18" opacity="0.45" />
      </svg>

      {/* Soft feathered cream radial clearing on tablet/mobile so dark editorial type always reads cleanly */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] lg:hidden"
        style={{
          background:
            'radial-gradient(ellipse 92% 78% at 38% 36%, rgba(255, 253, 249, 0.72) 0%, rgba(255, 253, 249, 0.25) 55%, rgba(255, 253, 249, 0) 100%)',
        }}
      />
    </div>
  );
}
