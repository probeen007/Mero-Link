'use client';
// Motion primitives. All of them are static under prefers-reduced-motion.
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

// Strokes inside .art-ink draw themselves when the block scrolls into view (CSS in globals.css does the dashes).
export function DrawOn({ children, className, once = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once, amount: 0.25 });
  const [armed, setArmed] = useState(false);
  useEffect(() => setArmed(true), []);
  const state = reduce || !armed ? undefined : inView ? 'in' : 'idle';
  return <div ref={ref} data-draw={state} className={className}>{children}</div>;
}

// The colour plate starts off register and slides into place when the block enters the view.
export function InRegister({ children, className, from = { x: 9, y: 7 }, to = { x: 3, y: 2 } }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { '--misreg-x': `${from.x}px`, '--misreg-y': `${from.y}px` }}
      whileInView={{ '--misreg-x': `${to.x}px`, '--misreg-y': `${to.y}px` }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 70, damping: 11, mass: 0.9 }}
    >
      {children}
    </motion.div>
  );
}

// Gentle sway from a top pivot, for flags, bunting and hanging signs. Wrap an svg group's html parent.
export function Flutter({ children, className, style, deg = 3, delay = 0, period = 2.6 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '50% 0%', ...style }}
      animate={reduce ? undefined : { rotate: [-deg, deg, -deg], skewX: [-deg, deg, -deg] }}
      transition={{ duration: period, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
