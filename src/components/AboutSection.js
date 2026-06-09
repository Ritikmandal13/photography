'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';

const milestones = [
  { year: '2014', title: 'The Beginning', desc: 'Picked up a camera for the first time, fell in love with capturing emotions' },
  { year: '2016', title: 'First Wedding', desc: 'Shot our first wedding for a close friend — and never looked back' },
  { year: '2018', title: '100th Wedding', desc: 'Reached the milestone of 100 weddings across Maharashtra' },
  { year: '2020', title: 'Studio Launch', desc: 'Opened our own studio in Civil Lines, Nagpur' },
  { year: '2022', title: 'Going Cinematic', desc: 'Added cinematic videography and drone coverage to our offerings' },
  { year: '2024', title: '500+ Weddings', desc: 'Proudly served 500+ couples and counting — your trust is our greatest achievement' },
];

const iconMap = {
  camera: (
    <svg className="w-6 h-6 stroke-gold fill-none transition-all duration-300 group-hover:scale-110" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
      <path d="M18.75 10.5h.008v.008h-.008V10.5Z" fill="currentColor" />
    </svg>
  ),
  lens: (
    <svg className="w-6 h-6 stroke-gold fill-none transition-all duration-300 group-hover:scale-110" viewBox="0 0 24 24" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="2" />
      <path strokeLinecap="round" d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </svg>
  ),
  drone: (
    <svg className="w-6 h-6 stroke-gold fill-none transition-all duration-300 group-hover:scale-110" viewBox="0 0 24 24" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3" />
      <path strokeLinecap="round" d="M12 2v7M12 15v7M2 12h7M15 12h7" />
      <circle cx="12" cy="2" r="1" />
      <circle cx="12" cy="22" r="1" />
      <circle cx="2" cy="12" r="1" />
      <circle cx="22" cy="12" r="1" />
    </svg>
  ),
  light: (
    <svg className="w-6 h-6 stroke-gold fill-none transition-all duration-300 group-hover:scale-110" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v15M12 9H6.75A.75.75 0 0 1 6 8.25V6.75A.75.75 0 0 1 6.75 6H12M12 9h5.25a.75.75 0 0 0 .75-.75V6.75a.75.75 0 0 0-.75-.75H12" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h4m-8 0h4" />
      <path strokeLinecap="round" d="M8 21h8" />
    </svg>
  ),
};

const equipment = [
  { 
    name: 'Canon EOS R5', 
    type: 'Primary Camera', 
    iconKey: 'camera', 
    description: '45MP flagship body delivering ultra-high-resolution details and rich color depth for stunning prints.',
    badge: '45MP Flagship'
  },
  { 
    name: 'Canon EOS R6 II', 
    type: 'Secondary Camera', 
    iconKey: 'camera', 
    description: 'Low-light beast with rapid autofocus to freeze high-energy dance floors and candlelit moments.',
    badge: 'Low Light King'
  },
  { 
    name: 'RF 28-70mm f/2 L', 
    type: 'Workhorse Lens', 
    iconKey: 'lens', 
    description: 'Ultra-bright zoom that mimics multiple high-end prime lenses for absolute clarity and flexibility.',
    badge: 'f/2 Constant'
  },
  { 
    name: 'RF 85mm f/1.2 L', 
    type: 'Portrait Lens', 
    iconKey: 'lens', 
    description: 'The ultimate portrait lens producing creamy, butter-smooth background bokeh and sharp details.',
    badge: 'Bokeh Master'
  },
  { 
    name: 'DJI Mavic 3 Pro', 
    type: 'Aerial Drone', 
    iconKey: 'drone', 
    description: 'Triple-lens drone providing cinematic 5.1K aerial views of venues and grand entrances.',
    badge: '5.1K Cinematic'
  },
  { 
    name: 'Profoto B10X Duo', 
    type: 'Lighting System', 
    iconKey: 'light', 
    description: 'Premium wireless strobe lights to sculpt beautiful, soft, studio-quality light anywhere.',
    badge: 'Studio Strobe'
  },
];

function TimelineItem({ milestone, index, isLast }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative flex items-start gap-6"
    >
      {/* Timeline line & dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-4 h-4 rounded-full bg-gold border-4 border-charcoal shadow-[0_0_12px_rgba(212,168,83,0.4)]" />
        {!isLast && <div className="w-0.5 h-full min-h-[80px] bg-gradient-to-b from-gold/40 to-transparent" />}
      </div>

      {/* Content */}
      <div className="pb-10">
        <span className="text-gold text-sm font-bold tracking-wider">{milestone.year}</span>
        <h3 className="text-cream text-xl font-bold mt-1" style={{ fontFamily: 'var(--font-heading)' }}>
          {milestone.title}
        </h3>
        <p className="text-cream/50 text-sm mt-2 leading-relaxed">{milestone.desc}</p>
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const storyRef = useRef(null);
  const storyInView = useInView(storyRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative scroll-mt-[90px]">
      {/* Visual divider / heading section */}
      <div className="container-main relative z-10 pt-20 pb-8">
        <SectionHeading
          title="About Manish Khatri"
          subtitle="The storyteller behind the camera capturing your timeless memories"
        />
      </div>

      {/* Story Section */}
      <div className="pb-20">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <motion.div
              ref={storyRef}
              initial={{ opacity: 0, x: -40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/images/mainsh_khatri.jpg"
                  alt="Manish Khatri - Wedding Photographer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </div>
              {/* Decorative frame - hidden on mobile to prevent overflow */}
              <div className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-2xl -z-10" />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="gold-line ml-0 mr-auto mb-6" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cream mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Hi, I&apos;m Manish Khatri
              </h2>
              <div className="space-y-4 text-cream/60 leading-relaxed">
                <p>
                  Based in the heart of Nagpur, I&apos;ve spent over a decade perfecting the art of wedding photography. What started as a passion for capturing candid moments has grown into a deep love for storytelling through imagery.
                </p>
                <p>
                  Every wedding is unique — the nervous excitement of a bride getting ready, the tearful joy of a father during the vidaai, the infectious laughter during sangeet. These are the moments I live to capture.
                </p>
                <p>
                  My approach blends cinematic aesthetics with documentary authenticity. I believe the best photographs happen when people forget the camera is there. That&apos;s when the magic happens.
                </p>
                <p className="text-gold/80 italic font-accent" style={{ fontFamily: 'var(--font-accent)' }}>
                  &ldquo;I don&apos;t just take photos — I preserve emotions, freeze time, and craft visual legacies that families will cherish for generations.&rdquo;
                </p>
              </div>

              <a href="#contact" className="btn-primary mt-8 inline-flex" id="about-contact-cta">
                Let&apos;s Work Together
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="section bg-pattern">
        <div className="container-main">
          <SectionHeading
            title="The Journey"
            subtitle="A decade of capturing love stories"
          />

          <div className="max-w-2xl mx-auto">
            {milestones.map((milestone, index) => (
              <TimelineItem
                key={milestone.year}
                milestone={milestone}
                index={index}
                isLast={index === milestones.length - 1}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Equipment */}
      <div className="section bg-charcoal-dark/30 py-24 relative overflow-hidden" id="equipment-section">
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-rose/5 blur-[100px] pointer-events-none" />

        <div className="container-main relative z-10">
          <SectionHeading
            title="Our Gear"
            subtitle="Professional equipment for exceptional results"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
            {equipment.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="relative glass rounded-2xl p-6 border border-gold/15 overflow-hidden flex flex-col justify-between group shadow-lg min-h-[250px]"
              >
                {/* Hover Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/25 group-hover:bg-gold/20 transition-all duration-300">
                      {iconMap[item.iconKey]}
                    </div>
                    <span className="text-[10px] tracking-[0.15em] font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full border border-gold/20">
                      {item.badge}
                    </span>
                  </div>

                  {/* Meta Type & Name */}
                  <p className="text-[11px] tracking-[0.2em] font-medium text-cream/40 uppercase mb-1">{item.type}</p>
                  <h3 className="text-xl font-bold text-cream mb-3 group-hover:text-gold transition-colors duration-300" style={{ fontFamily: 'var(--font-heading)' }}>
                    {item.name}
                  </h3>
                  
                  {/* Detailed Explanation */}
                  <p className="text-cream/60 text-sm leading-relaxed mb-4 font-accent italic" style={{ fontFamily: 'var(--font-accent)' }}>
                    {item.description}
                  </p>
                </div>

                {/* Border sliding highlight */}
                <div className="h-0.5 w-0 bg-gold group-hover:w-full transition-all duration-500 ease-out" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
