'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function SectionHeading({ title, subtitle, light = false, align = 'center' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const lineMargin = align === 'left' ? 'mr-auto ml-0' : 'mx-auto';

  return (
    <div
      ref={ref}
      className={`mb-12 md:mb-16 ${alignClass}`}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)',
      }}
    >
      {/* Decorative line */}
      <div className={`gold-line ${lineMargin} mb-4`} />

      {/* Title */}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
          light ? 'text-charcoal' : 'text-cream'
        }`}
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`text-lg md:text-xl font-accent italic ${
            light ? 'text-charcoal/60' : 'text-cream/50'
          }`}
          style={{ fontFamily: 'var(--font-accent)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
