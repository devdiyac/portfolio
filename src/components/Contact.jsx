import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Contact.css';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/devdiyac',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    url: 'mailto:diyachoudhuri03@gmail.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useIntersectionObserver();

  return (
    <section className="contact section" id="contact">
      <div className="contact__glow-orb" />

      <div className="contact__inner reveal" ref={sectionRef}>
        <span className="section-label">The Signal</span>
        <h2 className="contact__title">
          Let's build something
          <br />
          <span className="gradient-text">extraordinary together</span>
        </h2>

        <p className="contact__description">
          Got a project in mind? Want to collaborate on AI research or build something cool?
          I'm always open to interesting conversations and opportunities.
        </p>

        <a
          href="mailto:diyachoudhuri03@gmail.com"
          className="contact__cta"
        >
          <span>Say Hello</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>

        <div className="contact__email">
          <span className="contact__email-label">or email directly at</span>
          <a href="mailto:diyachoudhuri03@gmail.com" className="contact__email-link">
            diyachoudhuri03@gmail.com
          </a>
        </div>

        <div className="contact__socials">
          {SOCIAL_LINKS.map(({ name, url, icon }) => (
            <a
              key={name}
              href={url}
              target={url.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="contact__social-link"
              aria-label={name}
              title={name}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
