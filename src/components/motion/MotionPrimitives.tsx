import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Wraps each route page for smooth, subtle entrance transitions.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered reveal for editorial blocks & cards.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Line-by-line / word editorial headline reveal.
 */
export function HeadlineReveal({
  text,
  as = 'h1',
  className = '',
  delay = 0.08,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as];

  if (prefersReduced) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
    >
      {text}
    </Tag>
  );
}

/**
 * Subtle floating brand graphic element (uses supplied driPtee line-art doodles).
 */
export function FloatingDoodle({
  src,
  alt = '',
  className = '',
  distance = 10,
  duration = 5.5,
  rotate = 4,
}: {
  src: string;
  alt?: string;
  className?: string;
  distance?: number;
  duration?: number;
  rotate?: number;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.img
      src={src}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      loading="lazy"
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      animate={
        prefersReduced
          ? undefined
          : {
              y: [-distance, distance, -distance],
              rotate: [-rotate, rotate, -rotate],
            }
      }
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

/**
 * GSAP ScrollTrigger parallax image frame (used for editorial hero & storytelling).
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 48,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { y: -strength / 2, scale: 1.09 },
        {
          y: strength / 2,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Reusable GSAP ScrollTrigger staggered reveal wrapper for product grids.
 */
export function StaggerRevealGrid({
  children,
  className = '',
  depsKey = '',
}: {
  children: ReactNode;
  className?: string;
  depsKey?: string;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const isUpdate = hasMountedRef.current;
    hasMountedRef.current = true;

    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('[data-stagger-item]');
      if (!items || items.length === 0) return;

      if (isUpdate) {
        gsap.fromTo(
          items,
          { opacity: 0.35, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
        return;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [depsKey]);

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}
