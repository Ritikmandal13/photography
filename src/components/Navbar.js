'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/#hero', label: 'Home' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Scroll spy to update active section
  useEffect(() => {
    if (pathname !== '/') return;

    const sections = ['hero', 'portfolio', 'about', 'services', 'contact'];
    const observers = [];

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // trigger when section occupies main viewport area
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const isLinkActive = (href) => {
    const sectionId = href.replace('/#', '');
    return activeSection === sectionId;
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 glass shadow-lg'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="container-main flex items-center justify-between">
          {/* Logo */}
          <Link href="/#hero" className="flex items-center gap-3 group" id="nav-logo">
            <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center transition-all duration-300 group-hover:bg-gold/10">
              <span className="text-gold font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                M
              </span>
            </div>
            <div className="flex flex-col">
              <span
                className="text-cream text-sm font-bold tracking-wider uppercase"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Manish Khatri
              </span>
              <span className="text-gold/70 text-[10px] tracking-[0.2em] uppercase font-accent">
                Photography
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isLinkActive(link.href) ? 'active' : ''}`}
                id={`nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
            <a href="/#contact" className="btn-primary text-sm py-2.5 px-6" id="nav-book-cta">
              Book Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-cream origin-center"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
              className="block w-6 h-0.5 bg-cream"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-cream origin-center"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal-dark/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
            id="mobile-menu"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  className={`text-3xl font-bold tracking-wide transition-colors ${
                    isLinkActive(link.href) ? 'text-gold' : 'text-cream hover:text-gold'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <a
                href="/#contact"
                className="btn-primary text-lg mt-4"
                onClick={() => setMobileOpen(false)}
              >
                Book Your Date
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

