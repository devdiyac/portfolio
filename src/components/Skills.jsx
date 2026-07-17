import { useIntersectionObserver, useStaggerObserver } from '../hooks/useIntersectionObserver';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: '⚡',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML/CSS', level: 88 },
      { name: 'SQL', level: 70 },
    ],
  },
  {
    title: 'AI / ML',
    icon: '🧠',
    skills: [
      { name: 'Deep Learning', level: 85 },
      { name: 'Computer Vision', level: 80 },
      { name: 'NLP / RAG', level: 82 },
      { name: 'PyTorch', level: 78 },
    ],
  },
  {
    title: 'Web Dev',
    icon: '🌐',
    skills: [
      { name: 'React', level: 82 },
      { name: 'Node.js', level: 75 },
      { name: 'REST APIs', level: 80 },
      { name: 'Vite', level: 78 },
    ],
  },
  {
    title: 'Tools',
    icon: '🔧',
    skills: [
      { name: 'Git / GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Jupyter', level: 85 },
      { name: 'Linux', level: 72 },
    ],
  },
];

export default function Skills() {
  const titleRef = useIntersectionObserver();
  const gridRef = useStaggerObserver({ threshold: 0.1 });

  return (
    <section className="skills section" id="skills">
      <div className="skills__header reveal" ref={titleRef}>
        <span className="section-label">The Craft</span>
        <h2 className="section-title">
          Technologies I <span className="gradient-text">work with</span>
        </h2>
        <p className="section-subtitle">
          From training neural networks to crafting pixel-perfect UIs — here's my toolkit.
        </p>
      </div>

      <div className="skills__grid stagger-children" ref={gridRef}>
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title} className="skills__card">
            <div className="skills__card-header">
              <span className="skills__card-icon">{category.icon}</span>
              <h3 className="skills__card-title">{category.title}</h3>
            </div>

            <div className="skills__list">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skills__item">
                  <div className="skills__item-header">
                    <span className="skills__item-name">{skill.name}</span>
                    <span className="skills__item-level">{skill.level}%</span>
                  </div>
                  <div className="skills__bar">
                    <div
                      className="skills__bar-fill"
                      style={{ '--skill-level': `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="skills__card-glow" />
          </div>
        ))}
      </div>
    </section>
  );
}
