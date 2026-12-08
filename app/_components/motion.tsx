'use client';

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';

type WithChildren = { children: ReactNode; className?: string };

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Scroll-linked                                                       */
/* ------------------------------------------------------------------ */

/**
 * Moves its children vertically as the element passes through the viewport.
 * `speed` is the max offset in px (positive = slower than the page).
 * `rotate` optionally tilts it by ± that many degrees over the same range.
 */
export function Parallax({
  children,
  className,
  speed = 40,
  rotate = 0,
}: WithChildren & { speed?: number; rotate?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : rotate ? { y, rotate: r } : { y }}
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
    <motion.div ref={ref} className={className} style={reduce ? undefined : { rotate }}>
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
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${distance}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div className='flex w-max' style={reduce ? undefined : { x }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Slides content in sideways while it scrolls into view (big headings). */
export function ScrollSlide({
  children,
  className,
  from = -12,
}: WithChildren & { from?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, '0%']);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { x }}>
      {children}
    </motion.div>
  );
}

/** Grows a block from slightly smaller to full size as it enters the screen. */
export function ScrollScale({
  children,
  className,
  from = 0.9,
}: WithChildren & { from?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 35%'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 28]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { scale, borderRadius: radius }}
    >
      {children}
    </motion.div>
  );
}

/** Hero content drifts down and fades slightly as you scroll away from it. */
export function HeroDrift({ children, className }: WithChildren) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.25]);

  return (
    <motion.div className={className} style={reduce ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}

/** Thin bar at the very top that fills as you read the page. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden='true'
      className='fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-tangerine'
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
    />
  );
}

/** Sticky wrapper that slides away on scroll down and returns on scroll up. */
export function HideOnScroll({ children, className }: WithChildren) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    if (reduce || y < 160) setHidden(false);
    else if (y - prev > 4) setHidden(true); // clearly scrolling down
    else if (prev - y > 4) setHidden(false); // clearly scrolling up
    // tiny deltas (end of smooth scroll) leave it as is
  });

  return (
    <motion.div
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? 'bg-cream/85 shadow-[0_2px_0_#141414] backdrop-blur-md' : ''
      } ${className ?? ''}`}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.35, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* In-view                                                             */
/* ------------------------------------------------------------------ */

const offsets = {
  up: { y: 40 },
  left: { x: -60 },
  right: { x: 60 },
  pop: { scale: 0.85 },
} as const;

/** Fades + moves content in once when it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
  from = 'up',
}: WithChildren & {
  delay?: number;
  as?: 'div' | 'li' | 'article';
  from?: keyof typeof offsets;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Tag>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: (gap: number) => ({ transition: { staggerChildren: gap } }),
};

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const popChild: Variants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -6 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 420, damping: 18 },
  },
};

/**
 * Children wrapped in <StaggerItem> animate in one after another.
 * `onLoad` plays on page load instead of when scrolled into view.
 */
export function Stagger({
  children,
  className,
  gap = 0.08,
  onLoad = false,
  as = 'div',
}: WithChildren & { gap?: number; onLoad?: boolean; as?: 'div' | 'ul' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const play = onLoad ? { animate: 'show' } : { whileInView: 'show' };

  return (
    <Tag
      className={className}
      custom={gap}
      variants={staggerParent}
      initial={reduce ? false : 'hidden'}
      {...play}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  pop = false,
  as = 'div',
}: WithChildren & { pop?: boolean; as?: 'div' | 'li' | 'p' | 'span' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={pop ? popChild : staggerChild}>
      {children}
    </Tag>
  );
}

/** Counts a number up from 0 the first time it scrolls into view. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView || reduce || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 1.4,
      ease,
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Pointer                                                             */
/* ------------------------------------------------------------------ */

/** Pulls its child gently toward the mouse pointer (mouse only). */
export function Magnetic({
  children,
  className,
  strength = 0.3,
}: WithChildren & { strength?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className={`inline-block ${className ?? ''}`}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </motion.div>
  );
}
