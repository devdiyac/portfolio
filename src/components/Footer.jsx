import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <a href="#" className="footer__logo" onClick={scrollToTop}>
            <span className="footer__logo-bracket">&lt;</span>
            <span className="footer__logo-text">DC</span>
            <span className="footer__logo-bracket">/&gt;</span>
          </a>
          <p className="footer__tagline">
            Built with React & ☕ by Diya Choudhuri
          </p>
        </div>

        <div className="footer__center">
          <p className="footer__copyright">
            &copy; {currentYear} Diya Choudhuri. All rights reserved.
          </p>
        </div>

        <div className="footer__right">
          <button className="footer__back-top" onClick={scrollToTop}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      <div className="footer__gradient-line" />
    </footer>
  );
}
