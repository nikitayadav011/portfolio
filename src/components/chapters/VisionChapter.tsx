import { worldConfig } from '../../data/worldConfig';

export function VisionChapter() {
  const { vision } = worldConfig;

  return (
    <section
      id="vision"
      data-chapter="vision"
      className="chapter-section"
      aria-label="07 My Vision"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">07 // MY VISION</span>
          <span>DIRECTION &amp; ENTREPRENEURIAL AMBITION</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 980 }}>
          DREAM BIG. CREATE FEARLESSLY. <em>Build Independently.</em>
        </h2>

        <div className="vision-grid">
          <div className="reveal-item">
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--lime)',
                marginBottom: '1.25rem',
              }}
            >
              01 // {vision.shortTermTitle}
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                borderTop: '1px solid var(--rule-subtle)',
              }}
            >
              {vision.shortTermGoals.map((goal, idx) => (
                <li
                  key={goal}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: '1px solid var(--rule-subtle)',
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--lime)' }}>
                    0{idx + 1}
                  </span>
                  <span style={{ fontSize: '1.02rem', color: 'var(--text-warm)' }}>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal-item">
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--lime)',
                marginBottom: '1.25rem',
              }}
            >
              02 // {vision.longTermTitle}
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                borderTop: '1px solid var(--rule-subtle)',
              }}
            >
              {vision.longTermGoals.map((goal, idx) => (
                <li
                  key={goal}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: '1px solid var(--rule-subtle)',
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--lime)' }}>
                    0{idx + 1}
                  </span>
                  <span style={{ fontSize: '1.02rem', color: 'var(--text-warm)' }}>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
