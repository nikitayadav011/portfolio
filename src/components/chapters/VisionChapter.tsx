import { Compass, Rocket } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';

export function VisionChapter() {
  const { vision } = worldConfig;

  return (
    <section
      id="vision"
      data-chapter="vision"
      className="chapter-section"
      aria-label="Section 07: My Vision"
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 860 }}>
          <span className="eyebrow">SEC.07 // VISION &amp; TRAJECTORY</span>
          <h2 className="chapter-heading">
            Dream Big. Create Fearlessly. <em>Build Independently.</em>
          </h2>
        </div>

        <div className="vision-grid">
          <div
            className="hud-panel hud-panel-interactive reveal-item"
            style={{ padding: 'clamp(1.4rem, 3vw, 2.2rem)' }}
          >
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--acid)',
              }}
            >
              <Compass size={14} />
              <span>{vision.shortTermTitle}</span>
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '1.45rem 0 0',
                display: 'grid',
                gap: '0.95rem',
              }}
            >
              {vision.shortTermGoals.map((goal, idx) => (
                <li
                  key={goal}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.9rem',
                    paddingBottom: '0.85rem',
                    borderBottom:
                      idx < vision.shortTermGoals.length - 1
                        ? '1px solid var(--line-subtle)'
                        : 'none',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.7rem', color: 'var(--acid)' }}
                  >
                    0{idx + 1}
                  </span>
                  <span style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hud-panel hud-panel-interactive reveal-item"
            style={{
              padding: 'clamp(1.4rem, 3vw, 2.2rem)',
              borderColor: 'var(--acid-border)',
            }}
          >
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--acid)',
              }}
            >
              <Rocket size={14} />
              <span>{vision.longTermTitle}</span>
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '1.45rem 0 0',
                display: 'grid',
                gap: '0.95rem',
              }}
            >
              {vision.longTermGoals.map((goal, idx) => (
                <li
                  key={goal}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.9rem',
                    paddingBottom: '0.85rem',
                    borderBottom:
                      idx < vision.longTermGoals.length - 1
                        ? '1px solid var(--line-subtle)'
                        : 'none',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.7rem', color: 'var(--acid)' }}
                  >
                    0{idx + 1}
                  </span>
                  <span style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
