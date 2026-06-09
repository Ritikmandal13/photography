'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import AboutSection from '@/components/AboutSection';
import PortfolioSection from '@/components/PortfolioSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import VideoReel from '@/components/VideoReel';

/* ─── Bokeh Particles (Hero Background) ─── */
function BokehParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {particles.map((p) => (
        <div
          key={p.id}
          className="bokeh-particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   HOME PAGE (Unified SPA Layout)
   ═══════════════════════════════════════════ */
export default function Home() {
  const [selectedDate, setSelectedDate] = useState('');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* ═══ HERO SECTION ═══ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero">
        {/* Background Image with Parallax */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image
            src="/images/hero-bg.png"
            alt="Wedding photography golden hour"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className="gradient-overlay" />

        {/* Bokeh Particles */}
        <BokehParticles />

        {/* Content */}
        <motion.div
          className="relative z-10 container-main flex flex-col items-center justify-center text-center pt-32 pb-20"
          style={{ opacity: heroOpacity }}
        >
          {/* Text */}
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium"
            >
              Premium Wedding Photography
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-cream">Capturing</span>
              <br />
              <span className="text-gradient-gold">Your Forever</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-cream/60 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-accent"
              style={{ fontFamily: 'var(--font-accent)' }}
            >
              Cinematic wedding photography in Nagpur, crafting timeless stories of love, laughter, and togetherness.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a href="#portfolio" className="btn-primary text-base px-8 py-4" id="hero-portfolio-cta">
                View Portfolio
              </a>
              <a href="#contact" className="btn-secondary text-base px-8 py-4" id="hero-book-cta">
                Book Your Date
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-cream/40 text-xs tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-cream/20 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-gold"
            />
          </div>
        </motion.div>
      </section>

      {/* ═══ STATS SECTION ═══ */}
      <section className="section bg-pattern" id="stats">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter end={500} suffix="+" label="Weddings Shot" />
            <AnimatedCounter end={10} suffix="+" label="Years Experience" />
            <AnimatedCounter end={50} suffix="K+" label="Photos Delivered" />
            <AnimatedCounter end={100} suffix="%" label="Happy Couples" />
          </div>
        </div>
      </section>

      {/* ═══ CINEMATIC SHOWREEL SECTION ═══ */}
      <VideoReel />

      {/* ═══ ABOUT SECTION ═══ */}
      <AboutSection />

      {/* ═══ PORTFOLIO SECTION ═══ */}
      <PortfolioSection />

      {/* ═══ SERVICES SECTION ═══ */}
      <ServicesSection onDateSelect={setSelectedDate} />

      {/* ═══ TESTIMONIALS SECTION ═══ */}
      <section className="section" id="testimonials">
        <div className="container-main">
          <SectionHeading
            title="Love Letters"
            subtitle="Words from the couples whose stories we've captured"
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* ═══ CONTACT SECTION ═══ */}
      <ContactSection selectedDate={selectedDate} />
    </>
  );
}

