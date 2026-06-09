import Link from 'next/link';

const quickLinks = [
  { href: '/#hero', label: 'Home' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

const socialIconMap = {
  instagram: (
    <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
};

const socialLinks = [
  { href: 'https://instagram.com', label: 'Instagram', iconKey: 'instagram' },
  { href: 'https://youtube.com', label: 'YouTube', iconKey: 'youtube' },
  { href: 'https://facebook.com', label: 'Facebook', iconKey: 'facebook' },
];

export default function Footer() {
  return (
    <footer className="relative bg-charcoal-dark border-t border-gold/15" id="site-footer">
      {/* Subtle Top Gold Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] rounded-full bg-gold/5 blur-[80px] pointer-events-none" />

      <div className="container-main py-20 relative z-10">
        
        {/* Footer Top Header / Built-in CTA */}
        <div className="border-b border-gold/10 pb-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-cream mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Let&apos;s Capture Your Forever
            </h3>
            <p className="text-cream/50 text-sm md:text-base font-accent italic" style={{ fontFamily: 'var(--font-accent)' }}>
              Now accepting bookings for Nagpur, across Maharashtra &amp; destination weddings worldwide.
            </p>
          </div>
          <a href="#contact" className="btn-primary text-sm py-3.5 px-8 shadow-lg shadow-gold/5 hover:scale-105 transition-all duration-300">
            Check Studio Availability
          </a>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand & Narrative */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center bg-gold/5 shadow-md shadow-gold/5">
                <span className="text-gold font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>M</span>
              </div>
              <div>
                <h3 className="text-cream text-base font-bold tracking-wider uppercase leading-none mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
                  Manish Khatri
                </h3>
                <span className="text-gold/60 text-[10px] tracking-[0.25em] uppercase font-accent">Photography</span>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-accent)' }}>
              Preserving the raw emotions, deep connections, and golden hours of your special day with cinematic craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6 relative inline-block">
              Explore
              <span className="absolute bottom-[-6px] left-0 w-8 h-[1px] bg-gold/40" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/60 text-sm hover:text-gold hover:translate-x-1.5 inline-flex items-center gap-1.5 transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Studio Info */}
          <div>
            <h4 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6 relative inline-block">
              Studio Info
              <span className="absolute bottom-[-6px] left-0 w-8 h-[1px] bg-gold/40" />
            </h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-gold">
                  <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="leading-relaxed">Civil Lines, Nagpur,<br />Maharashtra 440001</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center flex-shrink-0 text-gold">
                  <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <a href="tel:+919876543210" className="hover:text-gold transition-colors font-medium">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold/5 border border-gold/15 flex items-center justify-center flex-shrink-0 text-gold">
                  <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <a href="mailto:hello@manishkhatri.com" className="hover:text-gold transition-colors font-medium">hello@manishkhatri.com</a>
              </li>
            </ul>
          </div>

          {/* Social connections */}
          <div>
            <h4 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6 relative inline-block">
              Connect With Us
              <span className="absolute bottom-[-6px] left-0 w-8 h-[1px] bg-gold/40" />
            </h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gold/5 border border-gold/15 flex items-center justify-center hover:bg-gold/15 hover:border-gold/30 hover:scale-105 transition-all duration-300 text-cream/70 hover:text-gold"
                  aria-label={social.label}
                >
                  {socialIconMap[social.iconKey]}
                </a>
              ))}
            </div>
            <p className="text-cream/40 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-accent)' }}>
              Available for assignments worldwide. Based out of Civil Lines, Nagpur.
            </p>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-xs">
            &copy; {new Date().getFullYear()} Manish Khatri Photography. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs font-accent italic" style={{ fontFamily: 'var(--font-accent)' }}>
            Crafted with passion in Nagpur
          </p>
        </div>
      </div>
    </footer>
  );
}
