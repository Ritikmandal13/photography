'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

export default function VideoReel() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-20% 0px' });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isInView) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isInView]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
      id="showreel"
    >
      {/* Section heading */}
      <div className="container-main relative z-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="gold-line" />
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-cream mb-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Our Cinematic Reel
          </h2>
          <p
            className="text-cream/50 text-lg max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            A glimpse into the moments we live to capture
          </p>
        </motion.div>
      </div>

      {/* Video Container */}
      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Video frame with decorative border */}
          <div className="relative rounded-2xl overflow-hidden border border-gold/15 shadow-2xl shadow-gold/5 group">
            {/* Aspect ratio container — 16:9 widescreen */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              {/* 
                The video is vertical (9:16). To display it horizontally (16:9) without distortion or excessive cropping:
                We set the video element's width to the container's height (56.25%) and height to the container's width (177.78%),
                and then rotate it -90 degrees around its center.
              */}
              <video
                ref={videoRef}
                src="/videos/mk.mp4"
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute top-1/2 left-1/2 object-cover cursor-pointer"
                style={{
                  width: '56.25%',
                  height: '177.78%',
                  transform: 'translate(-50%, -50%) rotate(-90deg)',
                  transformOrigin: 'center center',
                }}
                onClick={togglePlay}
              />

              {/* Gradient vignette overlay */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-charcoal-dark/30 via-transparent to-charcoal-dark/20 z-10" />

              {/* Play/Pause button */}
              <button
                onClick={togglePlay}
                className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group/btn"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-cream/40 backdrop-blur-sm flex items-center justify-center transition-all duration-500 ${
                    isPlaying
                      ? 'opacity-0 group-hover:opacity-100 bg-charcoal/40'
                      : 'opacity-100 bg-charcoal/50'
                  }`}
                >
                  {isPlaying ? (
                    <svg className="w-6 h-6 md:w-8 md:h-8 fill-cream" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 md:w-8 md:h-8 fill-cream ml-1" viewBox="0 0 24 24">
                      <polygon points="6,4 20,12 6,20" />
                    </svg>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Decorative frame behind - hidden on mobile to prevent overflow */}
          <div className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full border-2 border-gold/10 rounded-2xl -z-10" />
          <div className="hidden sm:block absolute -top-3 -left-3 w-full h-full border-2 border-gold/5 rounded-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
