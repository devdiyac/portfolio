import { useIntersectionObserver, useStaggerObserver } from '../hooks/useIntersectionObserver';
import './Experience.css';

const EXPERIENCES = [
  {
    role: 'Software Engineer Intern',
    company: 'HCLTech',
    period: 'May 2026 — June 2026',
    type: 'Internship',
    description: [
      'Ported a WindowsCE-based C/C++ application library to Linux, enabling it to run across multiple operating systems.',
      'Adapted the build configuration using GCC and CMake, fixing compatibility and build issues on Linux.',
      'Gained practical experience in C/C++, Linux development, native debugging, and cross-platform software development.',
    ],
    tech: ['C/C++', 'Linux', 'GCC', 'CMake'],
    color: 'violet',
  },
  {
    role: 'Researcher — Samsung PRISM Project',
    company: 'Samsung',
    period: 'Aug 2025 — June 2026',
    type: 'Research',
    description: [
      'Worked on Test-Time Adaptation (TTA) for Automatic Speech Recognition (ASR) in noisy acoustic environments.',
      'Involved in dataset preparation, model fine-tuning, and WER analysis to improve recognition accuracy.',
    ],
    tech: ['ASR', 'TTA', 'Deep Learning', 'Python'],
    color: 'cyan',
  },
  {
    role: 'Summer Intern',
    company: 'MedxAi Pvt Ltd',
    period: 'May 2025 — Aug 2025',
    type: 'Internship',
    description: [
      'Developed a full-stack patient screening platform enabling one-way video streaming between patients and doctors.',
      'Built CNN-based models for cervical cancer detection on large-scale medical image datasets, improving prediction accuracy.',
      'Contributed to CerviLens, the company\'s flagship AI product for cervical cancer screening.',
    ],
    tech: ['React', 'CNN', 'Medical AI', 'Full-Stack'],
    color: 'pink',
  },
];

export default function Experience() {
  const titleRef = useIntersectionObserver();
  const timelineRef = useStaggerObserver({ threshold: 0.05 });

  return (
    <section className="experience section" id="experience">
      <div className="experience__header reveal" ref={titleRef}>
        <span className="section-label">Experience</span>
        <h2 className="section-title">
          Where I've <span className="gradient-text">made an impact</span>
        </h2>
        <p className="section-subtitle">
          From Samsung research labs to healthcare AI startups — building real-world systems that matter.
        </p>
      </div>

      <div className="experience__timeline stagger-children" ref={timelineRef}>
        {EXPERIENCES.map((exp, i) => (
          <div key={i} className={`experience__card experience__card--${exp.color}`}>
            <div className="experience__card-line" />
            <div className="experience__card-dot" />

            <div className="experience__card-header">
              <div>
                <span className="experience__type">{exp.type}</span>
                <h3 className="experience__role">{exp.role}</h3>
                <span className="experience__company">{exp.company}</span>
              </div>
              <span className="experience__period">{exp.period}</span>
            </div>

            <ul className="experience__list">
              {exp.description.map((item, j) => (
                <li key={j} className="experience__list-item">
                  {item}
                </li>
              ))}
            </ul>

            <div className="experience__tech">
              {exp.tech.map((t) => (
                <span key={t} className="experience__tech-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
