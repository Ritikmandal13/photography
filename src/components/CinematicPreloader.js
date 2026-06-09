'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicPreloader() {
  const [phase, setPhase] = useState('loading'); // loading → revealing → done
  const hasRun = useRef(false);

  useEffect(() => {
    // Prevent double-run in strict mode
    if (hasRun.current) return;
    hasRun.current = true;

    // Check if already shown this session
    try {
      if (sessionStorage.getItem('mk_preloader') === '1') {
        setPhase('done');
        return;
      }
    } catch {
      // sessionStorage not available
    }

    // Lock scroll during preloader
    document.body.style.overflow = 'hidden';

    // Phase 1: Show loading screen with animations for ~3 seconds
    // Phase 2: Start the split-door reveal
    const revealTimer = setTimeout(() => {
      setPhase('revealing');
    }, 3000);

    // Phase 3: Fully remove preloader after doors finish sliding
    const doneTimer = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      try {
        sessionStorage.setItem('mk_preloader', '1');
      } catch {
        // ignore
      }
    }, 4400);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, []);

  // Don't render anything once done
  if (phase === 'done') return null;

  const isRevealing = phase === 'revealing';

  return (
    <div
      className="fixed inset-0 z-[9999]"
      style={{ pointerEvents: isRevealing ? 'none' : 'auto' }}
    >
      {/* ── TOP DOOR ── */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isRevealing ? '-102%' : '0%' }}
        transition={{
          duration: 1.3,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute top-0 left-0 w-full h-1/2 z-[9999]"
        style={{ background: '#08080e' }}
      />

      {/* ── BOTTOM DOOR ── */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isRevealing ? '102%' : '0%' }}
        transition={{
          duration: 1.3,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute bottom-0 left-0 w-full h-1/2 z-[9999]"
        style={{ background: '#08080e' }}
      />

      {/* ── SPLIT LINE (gold seam between doors) ── */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          isRevealing
            ? { scaleX: 0, opacity: 0 }
            : { scaleX: 1, opacity: 1 }
        }
        transition={
          isRevealing
            ? { duration: 0.3 }
            : { delay: 0.5, duration: 1.2, ease: 'easeInOut' }
        }
        className="absolute top-1/2 left-[10%] right-[10%] h-px z-[10000] origin-center"
        style={{
          background:
            'linear-gradient(90deg, transparent, #b8903d, #e8c882, #b8903d, transparent)',
        }}
      />

      {/* ── CENTER CONTENT ── */}
      <AnimatePresence>
        {!isRevealing && (
          <motion.div
            key="preloader-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-[10001]"
          >
            {/* Ornamental SVG Line Drawing */}
            <motion.svg
              width="120"
              height="24"
              viewBox="0 0 120 24"
              fill="none"
              className="mb-6"
            >
              {/* Left decorative curl */}
              <motion.path
                d="M60 12 Q45 2 20 12"
                stroke="#d4a853"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ delay: 0.3, duration: 1.2, ease: 'easeInOut' }}
              />
              {/* Right decorative curl */}
              <motion.path
                d="M60 12 Q75 2 100 12"
                stroke="#d4a853"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ delay: 0.3, duration: 1.2, ease: 'easeInOut' }}
              />
              {/* Center diamond */}
              <motion.path
                d="M57 12 L60 8 L63 12 L60 16 Z"
                stroke="#e8c882"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
              />
            </motion.svg>

            {/* Brand Name */}
            <motion.h1
              initial={{ opacity: 0, y: 16, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.4em' }}
              transition={{ delay: 0.8, duration: 1.4, ease: 'easeOut' }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-center"
              style={{
                fontFamily: 'var(--font-heading)',
                color: '#d4a853',
                textShadow: '0 0 40px rgba(212,168,83,0.25)',
              }}
            >
              Manish Khatri
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.45, y: 0 }}
              transition={{ delay: 1.6, duration: 1.0, ease: 'easeOut' }}
              className="text-[10px] sm:text-xs tracking-[0.3em] uppercase mt-3"
              style={{
                fontFamily: 'var(--font-accent)',
                color: '#f5f0eb',
                fontStyle: 'italic',
              }}
            >
              Visual Storyteller
            </motion.p>

            {/* Subtle loading indicator */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '80px' }}
              transition={{ delay: 1.8, duration: 1.2, ease: 'easeInOut' }}
              className="h-[1px] mt-8 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent, #d4a853, transparent)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
