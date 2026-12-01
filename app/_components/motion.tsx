'use client';

import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

type WithChildren = { children: ReactNode; className?: string };

/**
 * Moves its children vertically as the element passes through the viewport.
 * `speed` is the max offset in px — positive moves slower than the page,
 * negative moves faster. Disabled for prefers-reduced-motion.
 */
export function Parallax({
  children,
  className,
  speed = 40,
}: WithChildren & { speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y }}
    >
      {children}
    </motion.div>
  );
}

/** Rotates its children while scrolling past (used for stickers). */
export function SpinOnScroll({
  children,
  className,
  degrees = 40,
}: WithChildren & { degrees?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-degrees, degrees]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { rotate }}
    >
      {children}
    </motion.div>
  );
}

/** Slides a row horizontally as the page scrolls — a scroll-linked marquee. */
export function ScrollMarquee({
  children,
  className,
  distance = 30,
}: WithChildren & { distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `-${distance}%`]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div
        className='flex w-max'
        style={reduce ? undefined : { x }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Fades + lifts content in once when it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: WithChildren & { delay?: number; as?: 'div' | 'li' | 'article' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
