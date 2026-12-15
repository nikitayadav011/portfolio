import { worldConfig } from '../../data/worldConfig';

export function InterestsChapter() {
  return (
    <section
      id="interests"
      data-chapter="interests"
      className="chapter-section is-compact"
      aria-label="06 Personal Interests"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">06 // PERSONAL DIMENSION</span>
          <span>CURIOSITY &amp; CREATIVE BALANCE</span>
        </div>

        <div className="reveal-item" style={{ maxWidth: 760 }}>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.4rem)',
              fontWeight: 700,
              textTransform: 'uppercase',
              margin: 0,
              color: 'var(--starlight)',
            }}
          >
            Beyond Code — <span className="font-serif" style={{ fontStyle: 'italic', textTransform: 'none', color: 'var(--cyan)' }}>Creativity &amp; Curiosity</span>
          </h2>
        </div>

        <div className="interests-strip reveal-item">
          {worldConfig.interests.map((item, idx) => (
            <div key={item.id}>
              <div
                className="font-mono"
                style={{ fontSize: '0.62rem', color: 'var(--cyan)', letterSpacing: '0.16em' }}
              >
                0{idx + 1}
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '1.02rem',
                  color: 'var(--starlight)',
                  marginTop: '0.35rem',
                }}
              >
                {item.title}
              </div>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
