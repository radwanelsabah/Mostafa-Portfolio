import { professionalSkills, softwareProficiency, technicalSkills } from '../data.js';
import { useReveal } from '../hooks/useReveal.js';

function ProficiencyBar({ name, value }) {
  const [ref, visible] = useReveal(0.6);
  return (
    <div className="progress-item">
      <div className="progress-top">
        <span>{name}</span>
        <span className="mono">{value}%</span>
      </div>
      <div className="progress-bar" ref={ref}>
        <span className={visible ? 'active' : ''} style={{ '--value': `${value}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [headingRef, headingVisible] = useReveal();
  const [cardsRef, cardsVisible] = useReveal();
  const [softwareRef, softwareVisible] = useReveal();

  return (
    <section className="section alt-bg" id="skills">
      <div className="container">
        <div ref={headingRef} className={`section-heading reveal ${headingVisible ? 'visible' : ''}`}>
          <p className="eyebrow">Skills</p>
          <h2>Technical depth, paired with the ability to communicate it.</h2>
        </div>

        <div ref={cardsRef} className={`skills-grid reveal ${cardsVisible ? 'visible' : ''}`}>
          <div className="glass-card skill-card">
            <h3>Technical Skills</h3>
            <div className="chip-row wrap">
              {technicalSkills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card skill-card">
            <h3>Professional Skills</h3>
            <div className="chip-row wrap">
              {professionalSkills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={softwareRef} className={`software-section reveal ${softwareVisible ? 'visible' : ''}`}>
          <h3>
            Software Proficiency <span className="unit">— self-rated / 100</span>
          </h3>
          <div className="progress-list">
            {softwareProficiency.map((item) => (
              <ProficiencyBar key={item.name} name={item.name} value={item.value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
