import { useEffect, useState } from 'react';
import { aboutStats } from '../data.js';
import { useReveal } from '../hooks/useReveal.js';

function StatCounter({ value, label }) {
  const [ref, visible] = useReveal(0.6);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    const increment = Math.max(1, Math.ceil(value / 25));
    const timer = setInterval(() => {
      setCount((current) => {
        const next = current + increment;
        if (next >= value) {
          clearInterval(timer);
          return value;
        }
        return next;
      });
    }, 55);
    return () => clearInterval(timer);
  }, [visible, value]);

  return (
    <div ref={ref} className="stat-card">
      <span className="stat-value">{count}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function About() {
  const [headingRef, headingVisible] = useReveal();
  const [statsRef, statsVisible] = useReveal();

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div ref={headingRef} className={`section-heading reveal ${headingVisible ? 'visible' : ''}`}>
          <p className="eyebrow">Profile</p>
          <h2>Precision on paper, discipline on site.</h2>
          <p className="about-copy">
            I'm drawn to the part of civil engineering where a load path becomes a drawing someone
            can actually build from. My work spans structural analysis, detailing, and the technical
            office routines — quantity takeoffs, shop drawings, coordination — that turn a design
            into a buildable set of documents.
          </p>
        </div>
        <div ref={statsRef} className={`stat-grid reveal ${statsVisible ? 'visible' : ''}`}>
          {aboutStats.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
