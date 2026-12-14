import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function ComingSoonModal({ open, onClose }) {
  useEscapeClose(open, onClose);

  return (
    <AnimatePresence>
      {open ? (
        <ModalBackdrop onClose={onClose} label="Coming Soon on Play Store">
          <motion.div
            className="modal-card modal-card--compact"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Close modal" onClick={onClose}>
              &times;
            </button>
            <img
              className="modal-logo"
              src="/assets/app-icon.png"
              width="76"
              height="76"
              alt="UP Chunav Poster logo"
            />
            <span className="modal-pill">Google Play Store</span>
            <h2>Coming Soon on Play Store</h2>
            <p>
              UP Chunav Poster is not yet available for download. Something exciting is on the way.
            </p>
            <button className="btn btn-primary" type="button" onClick={onClose}>
              Got It
            </button>
          </motion.div>
        </ModalBackdrop>
      ) : null}
    </AnimatePresence>
  );
}

export function ScreenshotModal({ preview, onClose }) {
  useEscapeClose(Boolean(preview), onClose);

  return (
    <AnimatePresence>
      {preview ? (
        <ModalBackdrop onClose={onClose} label={preview.title}>
          <motion.div
            className="modal-card modal-card--preview"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Close preview" onClick={onClose}>
              &times;
            </button>
            <h2>{preview.title}</h2>
            <img src={preview.src} alt={preview.alt} />
          </motion.div>
        </ModalBackdrop>
      ) : null}
    </AnimatePresence>
  );
}

export function LegalModal({ kind, onClose }) {
  useEscapeClose(Boolean(kind), onClose);

  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <AnimatePresence>
      {kind ? (
        <ModalBackdrop onClose={onClose} label={title}>
          <motion.div
            className="modal-card modal-card--legal"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Close" onClick={onClose}>
              &times;
            </button>
            <h2>{title}</h2>
            {isPrivacy ? (
              <div className="legal-body">
                <p>
                  UP Chunav Poster uses the profile name, personal details, selected Uttar Pradesh political parties, and optional photograph you provide solely to personalise poster templates inside the app.
                </p>
                <p>
                  Official release privacy details and support contact information will be published on Google Play when the application launches.
                </p>
              </div>
            ) : (
              <div className="legal-body">
                <p>
                  UP Chunav Poster is an independent poster-making application currently preparing for launch on the Google Play Store.
                </p>
                <p>
                  Political party names are listed solely for template selection and do not imply endorsement or affiliation with any political party.
                </p>
              </div>
            )}
            <a className="legal-full-link" href={isPrivacy ? '/privacy.html' : '/terms.html'}>
              Open full {title} page
            </a>
          </motion.div>
        </ModalBackdrop>
      ) : null}
    </AnimatePresence>
  );
}

function ModalBackdrop({ children, onClose, label }) {
  return (
    <motion.div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      {children}
    </motion.div>
  );
}

function useEscapeClose(active, onClose) {
  useEffect(() => {
    if (!active) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active, onClose]);
}
