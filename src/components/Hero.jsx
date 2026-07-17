import { profile } from '../data.js';
import { useTypedText } from '../hooks/useTypedText.js';
import { useReveal } from '../hooks/useReveal.js';
import { scrollToId } from '../utils/scrollTo.js';

export default function Hero() {
  const typed = useTypedText(profile.typingWords);
  const [textRef, textVisible] = useReveal();
  const [cardRef, cardVisible] = useReveal();

  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-content">
        <div ref={textRef} className={`hero-text reveal ${textVisible ? 'visible' : ''}`}>
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>
            {profile.name} <span>{profile.surname}</span>
          </h1>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <p className="hero-role">
            <span className="typed-text">{typed}</span>
            <span className="typed-cursor">|</span>
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToId('contact');
              }}
            >
              Get in touch
            </a>
          </div>
          <div className="chip-row">
            <span className="chip">Structural Design</span>
            <span className="chip">Technical Office</span>
            <span className="chip">Future Civil Engineer</span>
          </div>
        </div>

        <div ref={cardRef} className={`hero-card reveal ${cardVisible ? 'visible' : ''}`}>
          <div className="titleblock">
            <div className="titleblock-photo">
              <img src={profile.photo} alt={`Portrait of ${profile.name} ${profile.surname}`} className="hero-image" />
            </div>
            <dl className="titleblock-rows">
              {profile.titleblock.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <a
        className="scroll-cue"
        href="#about"
        aria-label="Scroll to profile"
        onClick={(event) => {
          event.preventDefault();
          scrollToId('about');
        }}
      >
        <span />
      </a>
    </section>
  );
}
