import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Hero({ onComingSoon, onPreview }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const accentY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Layer 0: Subtle cream/purple gradient + soft silk wave backdrop */}
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          className="hero-backdrop-img"
          src="/assets/layer-backdrop.jpg"
          width="1344"
          height="756"
          alt=""
        />
        <div className="hero-bg-wash" />
      </div>

      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-logo-lockup">
            <img
              src="/assets/up-chunav-logo-full.jpg"
              width="807"
              height="193"
              alt="UP Chunav Poster official logo"
            />
          </div>

          <h1>Create Your Own UP Chunav Posters.</h1>

          <p className="hero-description">
            Personalise political posters with your name and photo. Create and share in seconds.
          </p>

          <div className="hero-buttons">
            <a className="btn btn-primary" href="#screenshots">
              Explore App
            </a>
            <button className="btn btn-secondary" type="button" onClick={onComingSoon}>
              <PlayIcon />
              <span>Coming Soon on Play Store</span>
            </button>
          </div>
        </motion.div>

        <div className="hero-stage">
          {/* Layer 1: Decorative translucent geometric accent with subtle scroll parallax */}
          <motion.div
            className="hero-accent-layer"
            style={{ y: accentY }}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/assets/layer-accent.png" width="512" height="512" alt="" />
          </motion.div>

          {/* Layer 2: Realistic smartphone mockup displaying the real app poster screen */}
          <motion.div
            className="hero-phone-layer"
            style={{ y: phoneY }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="phone-frame phone-frame--hero">
              <div className="phone-speaker" aria-hidden="true" />
              <button
                className="phone-screen-trigger"
                type="button"
                aria-label="Inspect Create and Share Posters screen"
                onClick={() =>
                  onPreview({
                    src: '/assets/screenshot-posters.jpg',
                    title: 'Create & Share Posters',
                    alt: 'UP Chunav Poster app posters screen',
                  })
                }
              >
                <img
                  src="/assets/screenshot-posters.jpg"
                  width="472"
                  height="1024"
                  alt="UP Chunav Poster app showing a personalised UP heritage poster"
                />
              </button>
            </div>
          </motion.div>

          {/* Layer 3: Subtle foreground depth pill */}
          <motion.div
            className="hero-depth-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="pill-dot" aria-hidden="true" />
            <span>Add name &amp; photo</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.3a1.5 1.5 0 0 0-.6 1.2v17a1.5 1.5 0 0 0 .6 1.2l.1.1 9.5-9.5v-.2L3.7 2.2l-.1.1Zm12.7 13.1-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1Zm.1-6.5L13.3 12 4.3 3c.4-.2 1-.1 1.6.2l10.5 5.7Zm0 6.2L5.9 20.8c-.6.3-1.2.4-1.6.2l9-9 3.1 3.1Z" />
    </svg>
  );
}
