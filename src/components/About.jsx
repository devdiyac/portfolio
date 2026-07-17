import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './About.css';

const STATS = [
  { value: '10+', label: 'Projects' },
  { value: '5+', label: 'Technologies' },
  { value: '2+', label: 'Years Coding' },
  { value: '∞', label: 'Curiosity' },
];

const TECH_STACK = [
  'Python', 'JavaScript', 'React', 'Deep Learning',
  'NLP', 'Computer Vision', 'Node.js', 'HTML/CSS',
];

export default function About() {
  const sectionRef = useIntersectionObserver();
  const leftRef = useIntersectionObserver({ threshold: 0.2 });
  const statsRef = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section className="about section" id="about">
      <div className="about__inner" ref={sectionRef}>
        <div className="about__left reveal-left" ref={leftRef}>
          <div className="about__avatar-wrapper">
            <img
              src="/portfolio/image.png"
              alt="Diya Choudhuri"
              className="about__avatar"
              loading="lazy"
            />
            <div className="about__avatar-ring" />
            <div className="about__avatar-dot" />
          </div>
        </div>

        <div className="about__right">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Crafting intelligent solutions at the
            <span className="gradient-text"> intersection of AI & Web</span>
          </h2>
          <p className="about__bio">
            I'm Diya Choudhuri — a developer passionate about building systems that think,
            learn, and serve. From medical image classification with homomorphic encryption
            to full-stack web applications, I thrive on solving complex problems with elegant code.
          </p>
          <p className="about__bio about__bio--secondary">
            Currently exploring cutting-edge deep learning, RAG systems, and secure computing.
            I believe the best technology is invisible — it just works beautifully.
          </p>

          <div className="about__tech">
            <h3 className="about__tech-title">Currently building with</h3>
            <div className="about__tech-pills">
              {TECH_STACK.map((tech) => (
                <span key={tech} className="about__tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="about__stats stagger-children" ref={statsRef}>
        {STATS.map(({ value, label }) => (
          <div key={label} className="about__stat">
            <span className="about__stat-value">{value}</span>
            <span className="about__stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
