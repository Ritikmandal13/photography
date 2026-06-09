'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';

const packageOptions = [
  'Silver — Essential Coverage',
  'Gold — Complete Experience',
  'Platinum — The Ultimate',
  'Custom Package',
  'Not Sure Yet',
];

export default function ContactSection({ selectedDate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    packageInterest: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (selectedDate) {
      setFormData((prev) => ({ ...prev, weddingDate: selectedDate }));
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [selectedDate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate form submission (replace with EmailJS integration)
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        weddingDate: '',
        venue: '',
        packageInterest: '',
        message: '',
      });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative pt-20 pb-16 overflow-hidden scroll-mt-[90px]">
      <div className="container-main relative z-10">
        <SectionHeading
          title="Get in Touch"
          subtitle="Let's start planning your dream wedding photography"
        />
      </div>

      {/* Contact Content */}
      <div className="section pt-4" id="contact-form-section">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-cream/60 text-sm mb-2 font-medium">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="Priya & Rahul"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-cream/60 text-sm mb-2 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-cream/60 text-sm mb-2 font-medium">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Wedding Date */}
                  <div>
                    <label htmlFor="weddingDate" className="block text-cream/60 text-sm mb-2 font-medium">
                      Wedding Date
                    </label>
                    <input
                      type="date"
                      id="weddingDate"
                      name="weddingDate"
                      value={formData.weddingDate}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Venue */}
                  <div>
                    <label htmlFor="venue" className="block text-cream/60 text-sm mb-2 font-medium">
                      Venue / Location
                    </label>
                    <input
                      type="text"
                      id="venue"
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="Hotel Centre Point, Nagpur"
                    />
                  </div>

                  {/* Package */}
                  <div>
                    <label htmlFor="packageInterest" className="block text-cream/60 text-sm mb-2 font-medium">
                      Package Interest
                    </label>
                    <select
                      id="packageInterest"
                      name="packageInterest"
                      value={formData.packageInterest}
                      onChange={handleChange}
                      className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all appearance-none"
                    >
                      <option value="" className="bg-charcoal text-cream">Select a package...</option>
                      {packageOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-charcoal text-cream">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-cream/60 text-sm mb-2 font-medium">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-charcoal-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
                    placeholder="Tell us about your wedding plans, vision, and any special requests..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  id="contact-submit"
                >
                  {status === 'sending' ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : status === 'success' ? (
                    '✓ Message Sent Successfully!'
                  ) : (
                    'Send Inquiry'
                  )}
                </button>

                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-400 text-sm"
                  >
                    Thank you! We&apos;ll get back to you within 24 hours.
                  </motion.p>
                )}
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Info Cards */}
              <div className="glass-card">
                <h3 className="text-gold text-xs font-bold tracking-[0.15em] uppercase mb-6">
                  Contact Information
                </h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Studio Address</p>
                      <p className="text-cream/50 text-sm mt-1">Civil Lines, Nagpur, Maharashtra 440001</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Phone</p>
                      <a href="tel:+919876543210" className="text-cream/50 text-sm mt-1 block hover:text-gold transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Email</p>
                      <a href="mailto:hello@manishkhatri.com" className="text-cream/50 text-sm mt-1 block hover:text-gold transition-colors">
                        hello@manishkhatri.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Working Hours</p>
                      <p className="text-cream/50 text-sm mt-1">Mon - Sat: 10 AM - 7 PM</p>
                      <p className="text-cream/50 text-sm">Sunday: By Appointment</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social Connections */}
              <div className="glass-card">
                <h3 className="text-gold text-xs font-bold tracking-[0.15em] uppercase mb-5">
                  Follow Our Work
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      label: 'Instagram',
                      handle: '@manish_khatri',
                      colorClass: 'hover:text-[#E1306C] hover:border-[#E1306C]/30 hover:bg-[#E1306C]/5',
                      icon: (
                        <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      ),
                      href: 'https://instagram.com'
                    },
                    {
                      label: 'YouTube',
                      handle: 'Manish Khatri',
                      colorClass: 'hover:text-[#FF0000] hover:border-[#FF0000]/30 hover:bg-[#FF0000]/5',
                      icon: (
                        <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
                        </svg>
                      ),
                      href: 'https://youtube.com'
                    },
                    {
                      label: 'Facebook',
                      handle: 'Manish Khatri',
                      colorClass: 'hover:text-[#1877F2] hover:border-[#1877F2]/30 hover:bg-[#1877F2]/5',
                      icon: (
                        <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      ),
                      href: 'https://facebook.com'
                    }
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex flex-col items-center justify-center p-4 rounded-xl border border-gold/10 bg-charcoal-light/10 text-center transition-all duration-300 hover:scale-[1.03] text-cream/70 hover:text-gold ${social.colorClass}`}
                    >
                      <div className="w-10 h-10 rounded-full bg-cream/5 border border-cream/10 flex items-center justify-center mb-2 text-cream/80 group-hover:text-current group-hover:border-current/30 transition-colors">
                        {social.icon}
                      </div>
                      <p className="text-cream font-semibold text-xs tracking-wider">{social.label}</p>
                      <p className="text-cream/40 text-[10px] mt-0.5 group-hover:text-current/65 transition-colors">{social.handle}</p>
                    </a>
                  ))}
                </div>
              </div>

              {/* Premium Map Block */}
              <div className="glass-card overflow-hidden p-0 relative group min-h-[300px] flex flex-col justify-end">
                {/* Visual Map Canvas Background */}
                <div className="absolute inset-0 bg-[#0f0f1c]">
                  {/* Styled Map SVG */}
                  <svg className="absolute inset-0 w-full h-full opacity-35 transition-opacity duration-700 group-hover:opacity-50" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <radialGradient id="mapGlow" cx="200" cy="130" r="140" fx="200" fy="130" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#d4a853" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#0e0e18" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="400" height="300" fill="url(#mapGlow)" />
                    
                    {/* Grid lines */}
                    <line x1="50" y1="0" x2="50" y2="300" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="150" y1="0" x2="150" y2="300" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="250" y1="0" x2="250" y2="300" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="350" y1="0" x2="350" y2="300" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="0" y1="150" x2="400" y2="150" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    <line x1="0" y1="225" x2="400" y2="225" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.12" />
                    
                    {/* Stylized vector roads */}
                    <path d="M-50,130 Q100,100 200,130 T450,130" stroke="#d4a853" strokeWidth="1.2" opacity="0.2" />
                    <path d="M200,-50 Q230,80 200,130 T200,350" stroke="#d4a853" strokeWidth="1.2" opacity="0.2" />
                    <path d="M50,-50 Q150,80 350,350" stroke="#d4a853" strokeWidth="0.5" opacity="0.12" />
                    <path d="M350,-50 Q250,80 50,350" stroke="#d4a853" strokeWidth="0.5" opacity="0.12" />

                    {/* Concentric Radar Rings around Central Nagpur Node */}
                    <circle cx="200" cy="130" r="30" stroke="#d4a853" strokeWidth="0.75" strokeDasharray="2 4" opacity="0.35" />
                    <circle cx="200" cy="130" r="60" stroke="#d4a853" strokeWidth="0.5" opacity="0.25" />
                    <circle cx="200" cy="130" r="100" stroke="#d4a853" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.15" />
                  </svg>
                  
                  {/* Central Glow Point — percentage-based for mobile */}
                  <div className="absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <span className="absolute w-12 h-12 rounded-full bg-gold/15 animate-ping" />
                    <span className="absolute w-6 h-6 rounded-full bg-gold/30 animate-pulse" />
                    <div className="relative w-3.5 h-3.5 rounded-full bg-gold border border-charcoal-dark shadow-[0_0_15px_#d4a853] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cream" />
                    </div>
                  </div>
                </div>

                {/* Glassmorphic Overlay Panel */}
                <div className="relative z-10 m-4 p-5 bg-charcoal-dark/75 backdrop-blur-md rounded-xl border border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 group-hover:border-gold/20 group-hover:bg-charcoal-dark/85">
                  <div className="text-center sm:text-left">
                    <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-gold bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/15">
                      Flagship Studio
                    </span>
                    <h4 className="text-lg font-bold text-cream mt-2 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                      Nagpur, Maharashtra
                    </h4>
                    <p className="text-xs text-cream/50">
                      Civil Lines • 21.1458° N, 79.0882° E
                    </p>
                  </div>
                  
                  <a
                    href="https://maps.google.com/?q=Civil+Lines+Nagpur+Maharashtra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto text-center btn-primary text-xs py-2.5 px-5 flex items-center justify-center gap-1.5 whitespace-nowrap shadow-lg shadow-gold/5"
                  >
                    <span>Get Directions</span>
                    <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
