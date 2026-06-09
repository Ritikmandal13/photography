'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '@/data/testimonials';

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(nextSlide, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused, nextSlide]);

  const t = testimonials[current];

  return (
    <div
      className="max-w-3xl mx-auto text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      id="testimonial-carousel"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="px-4"
        >
          {/* Stars */}
          <div className="star-rating text-2xl mb-6">
            {Array.from({ length: t.rating }, (_, i) => (
              <span key={i}>★</span>
            ))}
          </div>

          {/* Quote */}
          <blockquote
            className="text-xl md:text-2xl text-cream/80 leading-relaxed mb-8 italic"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          {/* Author */}
          <div>
            <p className="text-gold font-semibold text-lg">{t.name}</p>
            <p className="text-cream/40 text-sm mt-1">
              {t.venue} · {t.date}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-10">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-8 bg-gold'
                : 'bg-cream/20 hover:bg-cream/40'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
