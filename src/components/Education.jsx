import { useIntersectionObserver, useStaggerObserver } from '../hooks/useIntersectionObserver';
import './Education.css';

const EDUCATION_ITEMS = [
  {
    institution: 'Vellore Institute of Technology, Chennai',
    degree: 'B.Tech — Computer Science & Engineering (AI & ML)',
    period: '2023 — 2027',
    details: 'CGPA: 9.53 / 10.0',
    achievements: 'Top 10 Branch topper — Awarded merit certificate for being in the top 10 of the AIML branch.',
    color: 'cyan',
  },
  {
    institution: 'Chinmaya Vidyalaya, Anna Nagar, Chennai',
    degree: 'AISSCE (Class XII)',
    period: '2022 — 2023',
    details: 'Percentage: 98%',
    achievements: 'AISSCE Class 12th Board Examinations topper.',
    color: 'violet',
  },
];

export default function Education() {
  const titleRef = useIntersectionObserver();
  const gridRef = useStaggerObserver({ threshold: 0.05 });

  return (
    <section className="education section" id="education">
      <div className="education__header reveal" ref={titleRef}>
        <span className="section-label">Education</span>
        <h2 className="section-title">
          My Academic <span className="gradient-text">Background</span>
        </h2>
        <p className="section-subtitle">
          Academics and achievements at Vellore Institute of Technology and Chinmaya Vidyalaya.
        </p>
      </div>

      <div className="education__grid stagger-children" ref={gridRef}>
        {EDUCATION_ITEMS.map((edu, i) => (
          <div key={i} className={`education__card education__card--${edu.color}`}>
            <div className="education__card-header">
              <h3 className="education__institution">{edu.institution}</h3>
              <span className="education__period">{edu.period}</span>
            </div>
            <p className="education__degree">{edu.degree}</p>
            <p className="education__details">{edu.details}</p>
            {edu.achievements && (
              <div className="education__achievements">
                <span className="education__achievements-label">Key Achievement:</span>
                <p className="education__achievements-text">{edu.achievements}</p>
              </div>
            )}
            <div className="education__card-glow" />
          </div>
        ))}
      </div>
    </section>
  );
}
