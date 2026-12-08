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
      aria-label="Section 06: Personal Interests"
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 800 }}>
          <span className="eyebrow">SEC.06 // BEYOND TECHNOLOGY</span>
          <h2 className="chapter-heading">
            There&apos;s More To Me Than <em>Technology.</em>
          </h2>
        </div>

        <div className="beyond-grid">
          <div className="reveal-item">
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {worldConfig.beyond.interests.map((interest) => {
                const isActive = interest.id === current.id;
                return (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => setActiveId(interest.id)}
                    onMouseEnter={() => setActiveId(interest.id)}
                    className="hud-panel hud-panel-interactive"
                    style={{
                      textAlign: 'left',
                      padding: '1.05rem 1.3rem',
                      cursor: 'pointer',
                      borderColor: isActive ? 'var(--acid)' : 'var(--line-subtle)',
                      background: isActive ? 'rgba(22, 24, 29, 0.96)' : 'rgba(12, 13, 16, 0.8)',
                    }}
                    data-cursor="INSPECT"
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
                        style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}
                      >
                        {interest.title}
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.64rem',
                          letterSpacing: '0.14em',
                          color: 'var(--acid)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {interest.essence}
                      </span>
                    </div>
                    {isActive ? (
                      <p
                        style={{
                          margin: '0.55rem 0 0',
                          fontSize: '0.92rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {interest.reflection}
                      </p>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="beyond-gallery reveal-item parallax-stage">
            {worldConfig.beyond.galleryPlaceholders.map((item) => (
              <figure
                key={item.id}
                className="hud-panel beyond-photo-card"
                style={{ margin: 0 }}
                data-cursor="MEDIA"
              >
                <img src={item.image} alt={item.label} loading="lazy" decoding="async" />
                <figcaption style={{ padding: '0.7rem 0.35rem 0.2rem' }}>
                  <div
                    className="font-display"
                    style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}
                  >
                    {item.label}
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      color: 'var(--text-secondary)',
                      marginTop: '0.2rem',
                    }}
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
