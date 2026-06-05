'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ReactNode } from 'react';

const base: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  amount = 0.3,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'span' | 'p' | 'li';
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as any;
  return (
    <MotionTag
      variants={base}
      initial={reduce ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

// CSS-driven word reveal — no JS runtime dependency, runs on mount reliably.
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="word-mask">
          <span style={{ ['--word-delay' as any]: `${delay * 1000 + i * 70}ms` }}>{w}</span>
        </span>
      ))}
    </span>
  );
}
