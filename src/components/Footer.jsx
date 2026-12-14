export default function Footer({ onOpenLegal }) {
  const year = Math.max(2026, new Date().getFullYear());

  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home" aria-label="UP Chunav Poster home">
          <img src="/assets/app-icon.png" width="38" height="38" loading="lazy" alt="UP Chunav Poster logo" />
          <span>UP Chunav Poster</span>
        </a>

        <nav className="footer-legal" aria-label="Legal links">
          <a
            href="/privacy.html"
            onClick={(e) => {
              e.preventDefault();
              onOpenLegal('privacy');
            }}
          >
            Privacy Policy
          </a>
          <a
            href="/terms.html"
            onClick={(e) => {
              e.preventDefault();
              onOpenLegal('terms');
            }}
          >
            Terms &amp; Conditions
          </a>
        </nav>

        <p className="copyright">&copy; {year} UP Chunav Poster. All rights reserved.</p>
      </div>
    </footer>
  );
}
