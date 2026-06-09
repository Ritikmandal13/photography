Here's a comprehensive professional plan for Manish Khatri Photography — a stunning 3D animated wedding photography website built with Spline (Antigravity) + Google Whisk generated assets.

🎯 Website Strategy Overview
Brand Vibe: Romantic · Cinematic · Premium · Timeless
Target Audience: Couples planning weddings in Nagpur/Vidarbha region, Maharashtra
Goal: Convert visitors into inquiries — bookings, not just views

📐 Page Structure & 3D Animation Plan
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation-duration: 0.25s;
    animation-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
  }
VvisualizeVvisualize show_widget
🎬 3D Animation Breakdown — What to Make
Spline / Antigravity Scenes (build these)
Scene 1 — Hero Camera Object
A detailed 3D DSLR camera model, slowly orbiting in space. Rose petals and bokeh orbs float around it. When the user moves their mouse, the camera subtly tilts with parallax depth. This is your single strongest brand statement.
Scene 2 — Portfolio Carousel
A circular arrangement of photo frames in 3D space, rotating slowly. Each frame is slightly tilted on its Y-axis. On hover, a card floats forward and scales up. This is the standout interaction on the whole site.
Scene 3 — Journey Path
An abstract 3D curved road/ribbon that the camera flies along as the user scrolls — each "stop" on the path reveals a process step card. Think of it like a wedding aisle in 3D space.
Scene 4 — Contact Map Pin
A minimal stylised 3D globe or city terrain centered on Nagpur, with a glowing location pin. Soft ambient light, no heavy textures.

Google Whisk Assets (generate these)
AssetPrompt DirectionHero mood image"Indian wedding golden hour, bokeh photography, cinematic, editorial"Ceremony set"Hindu wedding mandap ceremony, aerial shot, warm tones, fine art"Couple portrait"Indian bride and groom portrait, dramatic backlighting, Nagpur"About section"Photographer silhouette at golden hour, camera in hand, artistic"Testimonial avatars"Illustrated Indian couple portrait, warm minimalist style"

🛠️ Tech Stack Recommendation
Framework: Next.js 14 (App Router) — fast, SEO-friendly for a photography business
3D: Spline (embed via @splinetool/react-spline) or Three.js for custom scenes
Scroll Animations: GSAP ScrollTrigger — industry standard for this type of site
Styling: Tailwind CSS + Framer Motion for micro-interactions
Gallery: Lightgallery.js or custom masonry with lazy loading
Contact: Emailjs or Formspree + WhatsApp deep link
Hosting: Vercel — free tier handles this perfectly

💡 Key Differentiators to Build In

Date availability checker — a simple calendar showing booked vs available dates. This alone dramatically increases conversions for photographers.
Before/after slider — raw vs edited photo comparison using a drag handle. Shows editing skill instantly.
Video reel autoplay — 15-second muted cinematic reel that plays on hero load. Nothing sells wedding photography faster than motion.
WhatsApp sticky CTA — always-visible floating button. Most Indian wedding clients prefer WhatsApp over email.
Nagpur/Vidarbha emphasis — localised copy mentioning venues (Hotel Centre Point, Raddison Blu, etc.) improves Google search rankings for local queries.