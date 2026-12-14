import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SCREENSHOTS } from '../data/siteData.js';

const SWIPE_OFFSET_THRESHOLD = 46;
const SWIPE_VELOCITY_THRESHOLD = 300;
const SLIDE_GAP = 22;

export default function ScreenshotGallery({ onPreview }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [layout, setLayout] = useState({ viewportWidth: 960, slideWidth: 264 });
  const viewportRef = useRef(null);
  const draggedRef = useRef(false);

  useEffect(() => {
    const updateSize = () => {
      if (!viewportRef.current) return;
      const viewportWidth = viewportRef.current.clientWidth;
      const slideWidth =
        viewportWidth < 520 ? Math.min(Math.round(viewportWidth * 0.72), 248) : 264;
      setLayout({ viewportWidth, slideWidth });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, []);

  const stepPx = layout.slideWidth + SLIDE_GAP;
  const centerPad = Math.max(16, (layout.viewportWidth - layout.slideWidth) / 2);

  const goTo = (index) => {
    setActiveIndex(Math.max(0, Math.min(SCREENSHOTS.length - 1, index)));
  };

  const handleDragEnd = (_, info) => {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_OFFSET_THRESHOLD || velocity.x < -SWIPE_VELOCITY_THRESHOLD) {
      goTo(activeIndex + 1);
    } else if (offset.x > SWIPE_OFFSET_THRESHOLD || velocity.x > SWIPE_VELOCITY_THRESHOLD) {
      goTo(activeIndex - 1);
    }
    setTimeout(() => {
      draggedRef.current = false;
    }, 60);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
    if (event.key === 'ArrowRight') goTo(activeIndex + 1);
  };

  return (
    <section id="screenshots" className="gallery-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          <h2>Explore the App</h2>
          <p>Swipe or drag through the real UP Chunav Poster screens</p>
        </motion.div>

        <div
          className="gallery-stage"
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="UP Chunav Poster app screenshots"
          onKeyDown={handleKeyDown}
        >
          <button
            className="gallery-arrow gallery-arrow--prev"
            type="button"
            aria-label="Previous screenshot"
            disabled={activeIndex === 0}
            onClick={() => goTo(activeIndex - 1)}
          >
            <ChevronLeft />
          </button>

          <motion.div
            className="gallery-track"
            style={{
              gap: SLIDE_GAP,
              paddingLeft: centerPad,
              paddingRight: centerPad,
              touchAction: 'pan-y',
            }}
            drag="x"
            dragConstraints={{ left: -stepPx * (SCREENSHOTS.length - 1), right: 0 }}
            dragElastic={0.18}
            onDragStart={() => {
              draggedRef.current = true;
            }}
            onDragEnd={handleDragEnd}
            animate={{ x: -activeIndex * stepPx }}
            transition={{ type: 'spring', stiffness: 280, damping: 29 }}
          >
            {SCREENSHOTS.map((shot, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.div
                  key={shot.id}
                  className={`gallery-slide${isActive ? ' is-active' : ''}`}
                  style={{ width: layout.slideWidth }}
                  animate={{
                    scale: isActive ? 1 : 0.87,
                    opacity: isActive ? 1 : 0.55,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                >
                  <div className="phone-frame phone-frame--gallery">
                    <div className="phone-speaker" aria-hidden="true" />
                    <button
                      className="phone-screen-trigger"
                      type="button"
                      aria-label={isActive ? `Enlarge ${shot.caption}` : `Select ${shot.caption}`}
                      onClick={() => {
                        if (draggedRef.current) return;
                        if (isActive) {
                          onPreview({ src: shot.src, title: shot.caption, alt: shot.alt });
                        } else {
                          goTo(index);
                        }
                      }}
                    >
                      <img
                        src={shot.src}
                        width="472"
                        height="1024"
                        draggable={false}
                        loading="lazy"
                        alt={shot.alt}
                      />
                    </button>
                  </div>
                  <p className="gallery-caption">{shot.caption}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <button
            className="gallery-arrow gallery-arrow--next"
            type="button"
            aria-label="Next screenshot"
            disabled={activeIndex === SCREENSHOTS.length - 1}
            onClick={() => goTo(activeIndex + 1)}
          >
            <ChevronRight />
          </button>
        </div>

        <div className="gallery-dots" role="tablist" aria-label="Screenshot slides">
          {SCREENSHOTS.map((shot, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={shot.caption}
                className={`gallery-dot${isActive ? ' is-active' : ''}`}
                onClick={() => goTo(index)}
              >
                {isActive ? (
                  <motion.span
                    className="gallery-dot-fill"
                    layoutId="gallery-active-dot"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
