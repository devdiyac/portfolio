import { useTiltEffect } from '../hooks/useTiltEffect';
import { useIntersectionObserver, useStaggerObserver } from '../hooks/useIntersectionObserver';
import './Projects.css';

const FEATURED_PROJECTS = [
  {
    title: 'Homomorphic Encryption × Medical AI',
    description:
      'Secure medical image classification using homomorphic encryption with Henon Map. Enables ML inference on encrypted data — preserving patient privacy without sacrificing diagnostic accuracy.',
    tech: ['Python', 'Deep Learning', 'Cryptography', 'Medical AI'],
    github: 'https://github.com/devdiyac/Homomorphic-with-Henon-Map-Encryption-Medical-Image-Classification',
    color: 'violet',
    emoji: '🔐',
  },
  {
    title: 'Med-Rag',
    description:
      'A Retrieval-Augmented Generation system for medical queries. Combines document retrieval with large language models to provide accurate, source-grounded medical information.',
    tech: ['Python', 'NLP', 'RAG', 'Jupyter', 'LLM'],
    github: 'https://github.com/devdiyac/Med-Rag',
    color: 'cyan',
    emoji: '🏥',
  },
  {
    title: 'Work-Dex',
    description:
      'A modern productivity and work management application built with JavaScript. Streamlines task organization and workflow management with an intuitive interface.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Productivity'],
    github: 'https://github.com/devdiyac/Work-Dex',
    color: 'pink',
    emoji: '📋',
  },
  {
    title: 'Weather App',
    description:
      'Real-time weather application with beautiful UI and live data. Features city search, current conditions, and forecasts powered by weather APIs.',
    tech: ['JavaScript', 'API Integration', 'CSS', 'Responsive'],
    github: 'https://github.com/devdiyac/weather-app',
    demo: 'https://devdiyac.github.io/weather-app/',
    color: 'green',
    emoji: '🌦️',
  },
];

function ProjectCard({ project, index }) {
  const tiltRef = useTiltEffect(8);

  return (
    <div
      className={`project-card project-card--${project.color}`}
      ref={tiltRef}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="tilt-shine" />
      <div className="project-card__ribbon">{project.emoji}</div>

      <div className="project-card__content">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="project-card__tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>Source Code</span>
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link project-card__link--demo"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      <div className="project-card__border-glow" />
    </div>
  );
}

export default function Projects() {
  const titleRef = useIntersectionObserver();
  const gridRef = useStaggerObserver({ threshold: 0.05 });

  return (
    <section className="projects section" id="projects">
      <div className="projects__header reveal" ref={titleRef}>
        <span className="section-label">The Work</span>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">
          Hand-picked projects that showcase my problem-solving approach — from encrypted AI to interactive web apps.
        </p>
      </div>

      <div className="projects__grid stagger-children" ref={gridRef}>
        {FEATURED_PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
