'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function GalleryGrid({ images, onImageClick }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="masonry-grid" id="gallery-grid">
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group relative img-hover-zoom cursor-pointer"
          onClick={() => onImageClick?.(index)}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
              <div>
                <h3 className="text-cream text-lg font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                  {image.title}
                </h3>
                <p className="text-gold/80 text-sm mt-1">{image.location}</p>
              </div>
            </div>

            {/* Gold border glow on hover */}
            <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-gold/30 transition-all duration-500" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
