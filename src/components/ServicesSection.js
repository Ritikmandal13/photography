'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import DateChecker from '@/components/DateChecker';
import { services } from '@/data/services';

const serviceIconMap = {
  editing: (
    <svg className="w-8 h-8 stroke-gold fill-none mx-auto mb-3" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
  ),
  gallery: (
    <svg className="w-8 h-8 stroke-gold fill-none mx-auto mb-3" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  social: (
    <svg className="w-8 h-8 stroke-gold fill-none mx-auto mb-3" viewBox="0 0 24 24" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <path d="M12 18h.01" strokeLinecap="round" strokeWidth="2" />
    </svg>
  ),
  consult: (
    <svg className="w-8 h-8 stroke-gold fill-none mx-auto mb-3" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0Zm0 0H8.63c.08 0 .15-.03.2-.08a.246.246 0 0 0 .044-.262a.25.25 0 0 0-.224-.158H8.63Zm3 0a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0Zm0 0H11.63c.08 0 .15-.03.2-.08a.246.246 0 0 0 .044-.262a.25.25 0 0 0-.224-.158H11.63Zm3.75 0a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0Zm0 0h-.005c-.08 0-.15.03-.2.08a.246.246 0 0 0-.044.262c.03.07.1.12.18.14a.25.25 0 0 0 .064.018h.005Zm-9.692 9.06h.007l.032 1.219a.75.75 0 0 0 1.102.618l2.424-1.32a.75.75 0 0 1 .37-.1H12c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25 2.25 6.615 2.25 12a9.723 9.723 0 0 0 2.172 6.136l-.359 1.357a.75.75 0 0 0 .93.93l1.722-.513a.75.75 0 0 1 .6-.1H8.625v-.06h-.06Z" />
    </svg>
  ),
};

function PricingCard({ plan, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`pricing-card glass-card ${plan.featured ? 'featured' : ''}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-6 -mt-2">
        <Image
          src={plan.image}
          alt={plan.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
      </div>

      {/* Name */}
      <h3
        className={`text-2xl font-bold mb-1 ${plan.featured ? 'text-gold' : 'text-cream'}`}
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {plan.name}
      </h3>
      <p className="text-cream/40 text-sm mb-4 italic font-accent" style={{ fontFamily: 'var(--font-accent)' }}>
        {plan.tagline}
      </p>

      {/* Price */}
      <div className="mb-6">
        <span className="text-3xl font-bold text-cream" style={{ fontFamily: 'var(--font-heading)' }}>
          {plan.price}
        </span>
        <p className="text-cream/30 text-xs mt-1">{plan.priceNote}</p>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8 text-left">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-cream/60">
            <span className="text-gold mt-0.5 flex-shrink-0">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className={plan.featured ? 'btn-primary w-full' : 'btn-secondary w-full'}
        id={`pricing-${plan.id}-cta`}
      >
        Choose {plan.name}
      </a>
    </motion.div>
  );
}

export default function ServicesSection({ onDateSelect }) {
  return (
    <section id="services" className="relative pt-20 scroll-mt-[90px]">
      <div className="container-main relative z-10">
        <SectionHeading
          title="Services & Pricing"
          subtitle="Premium packages designed for every celebration"
        />
      </div>

      {/* Pricing Cards */}
      <div className="section pt-4" id="pricing">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {services.map((plan, index) => (
              <PricingCard key={plan.id} plan={plan} index={index} />
            ))}
          </div>

          <p className="text-center text-cream/30 text-sm mt-8">
            Custom packages available for destination weddings and multi-day celebrations.{' '}
            <a href="#contact" className="text-gold hover:text-gold-light underline">
              Contact us
            </a>{' '}
            to discuss your needs.
          </p>
        </div>
      </div>

      {/* Before/After Slider */}
      <div className="section bg-pattern" id="before-after">
        <div className="container-main">
          <SectionHeading
            title="The Edit"
            subtitle="See the magic of professional post-processing"
          />

          <div className="max-w-3xl mx-auto">
            <BeforeAfterSlider
              beforeSrc="/images/before-after/before.png"
              afterSrc="/images/before-after/after.png"
              beforeLabel="Raw"
              afterLabel="Edited"
            />
            <p className="text-center text-cream/30 text-sm mt-4">
              Drag the slider to see the difference professional editing makes
            </p>
          </div>
        </div>
      </div>

      {/* Date Availability */}
      <div className="section" id="availability">
        <div className="container-main">
          <SectionHeading
            title="Check Availability"
            subtitle="Find the perfect date for your celebration"
          />

          <DateChecker onDateSelect={onDateSelect} />

          <p className="text-center text-cream/30 text-sm mt-6">
            Found an available date?{' '}
            <a href="#contact" className="text-gold hover:text-gold-light underline">
              Book it now
            </a>{' '}
            before it&apos;s gone!
          </p>
        </div>
      </div>

      {/* What's Included */}
      <div className="section bg-pattern" id="whats-included">
        <div className="container-main">
          <SectionHeading
            title="Every Package Includes"
            subtitle="The essentials that make us different"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { iconKey: 'editing', title: 'Professional Editing', desc: 'Color grading, retouching, and cinematic post-processing on every photo' },
              { iconKey: 'gallery', title: 'Online Gallery', desc: 'Private, password-protected online gallery for easy sharing with family' },
              { iconKey: 'social', title: 'Social Media Ready', desc: 'Optimized images for Instagram, Facebook, and WhatsApp sharing' },
              { iconKey: 'consult', title: 'Pre-Wedding Consult', desc: 'Detailed planning meeting to understand your vision and preferences' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card text-center"
              >
                <div className="mb-2">{serviceIconMap[item.iconKey]}</div>
                <h3 className="text-cream font-semibold text-base mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA section removed/integrated with contact at the bottom */}
    </section>
  );
}
