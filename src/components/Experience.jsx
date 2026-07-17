import { experience } from '../data.js';
import { useReveal } from '../hooks/useReveal.js';

export default function Experience() {
  const [headingRef, headingVisible] = useReveal();
  const [timelineRef, timelineVisible] = useReveal();

  return (
    <section className="section" id="experience">
      <div className="container">
        <div ref={headingRef} className={`section-heading reveal ${headingVisible ? 'visible' : ''}`}>
          <p className="eyebrow">Experience</p>
          <h2>Growing through internships, training, and project exposure.</h2>
        </div>

        <div ref={timelineRef} className={`timeline reveal ${timelineVisible ? 'visible' : ''}`}>
          {experience.map((item) => (
            <div className="timeline-item" key={item.index}>
              <span className="timeline-index">{item.index}</span>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
