import { useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

export function BeyondChapter() {
  const [activeId, setActiveId] = useState(worldConfig.beyond.interests[0].id);
  const current =
    worldConfig.beyond.interests.find((item) => item.id === activeId) ??
    worldConfig.beyond.interests[0];

  return (
    <section
      id="beyond"
      data-chapter="beyond"
      className="chapter-section"
      aria-label="06 Manifesto and Beyond Technology"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">06 // MANIFESTO &amp; BEYOND</span>
          <span>PHILOSOPHY &amp; PERSONAL INTERESTS</span>
        </div>

        {/* Oversized Kinetic Manifesto Typography */}
        <div className="manifesto-stack" aria-label="Personal Manifesto">
          {worldConfig.brand.manifestoWords.map((word, idx) => (
            <div
              key={word}
              className={`manifesto-word ${idx === 3 ? 'is-lime' : ''}`}
              data-manifesto-dir={idx % 2 === 0 ? '1' : '-1'}
            >
              {word}
            </div>
          ))}
        </div>

        <p
          className="font-serif reveal-item"
          style={{
            marginTop: '2rem',
            fontSize: 'clamp(1.6rem, 3.2vw, 2.75rem)',
            fontStyle: 'italic',
            color: 'var(--text-warm)',
          }}
        >
          &ldquo;{worldConfig.brand.tagline}&rdquo;
        </p>

        <div className="beyond-grid">
          <div className="reveal-item" style={{ borderTop: '1px solid var(--rule-subtle)' }}>
            {worldConfig.beyond.interests.map((interest) => {
              const isActive = interest.id === current.id;
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => setActiveId(interest.id)}
                  onMouseEnter={() => setActiveId(interest.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '1.15rem 0',
                    background: 'transparent',
                    border: 0,
                    borderBottom: `1px solid ${isActive ? 'var(--lime)' : 'var(--rule-subtle)'}`,
                    cursor: 'pointer',
                    color: 'var(--text-warm)',
                  }}
                  data-cursor="OPEN"
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '1rem',
                    }}
                  >
                    <span
                      className="font-display"
                      style={{
                        fontSize: '1.35rem',
                        color: isActive ? 'var(--lime)' : 'var(--text-warm)',
                      }}
                    >
                      {interest.title}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.62rem',
                        letterSpacing: '0.14em',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {interest.essence}
                    </span>
                  </div>
                  {isActive ? (
                    <p style={{ margin: '0.55rem 0 0', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                      {interest.reflection}
                    </p>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="beyond-gallery reveal-item parallax-stage">
            {worldConfig.beyond.galleryVisuals.map((item) => (
              <figure key={item.id} className="beyond-photo-card" data-cursor="ART">
                <img src={item.image} alt={item.label} loading="lazy" decoding="async" />
                <figcaption style={{ padding: '0.7rem 0.65rem' }}>
                  <div className="font-display" style={{ fontSize: '0.95rem', color: 'var(--text-warm)' }}>
                    {item.label}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.6rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}
                  >
                    {item.note}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
