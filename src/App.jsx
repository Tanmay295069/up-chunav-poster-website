import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ScreenshotGallery from './components/ScreenshotGallery.jsx';
import Features from './components/Features.jsx';
import Parties from './components/Parties.jsx';
import Footer from './components/Footer.jsx';
import { ComingSoonModal, LegalModal, ScreenshotModal } from './components/Modals.jsx';

export default function App() {
  const [soonOpen, setSoonOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [legalKind, setLegalKind] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar onComingSoon={() => setSoonOpen(true)} />

      <main id="main">
        <Hero onComingSoon={() => setSoonOpen(true)} onPreview={setPreview} />
        <ScreenshotGallery onPreview={setPreview} />
        <Features />
        <Parties />
      </main>

      <Footer onOpenLegal={setLegalKind} />

      <ComingSoonModal open={soonOpen} onClose={() => setSoonOpen(false)} />
      <ScreenshotModal preview={preview} onClose={() => setPreview(null)} />
      <LegalModal kind={legalKind} onClose={() => setLegalKind(null)} />
    </MotionConfig>
  );
}
