import { useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

export function JourneyChapter() {
  const [selectedId, setSelectedId] = useState(worldConfig.journey[0].id);
  const selected =
    worldConfig.journey.find((m) => m.id === selectedId) ?? worldConfig.journey[0];

  return (
    <section
      id="journey"
      data-chapter="journey"
      className="chapter-section"
      aria-label="Section 03: My Journey"
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 820 }}>
          <span className="eyebrow">SEC.03 // MY JOURNEY</span>
          <h2 className="chapter-heading">
            Every Experience Shapes <em>Who I Become.</em>
          </h2>
        </div>

        <div className="journey-track reveal-item">
          {worldConfig.journey.map((milestone, index) => {
            const isSelected = milestone.id === selectedId;
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => setSelectedId(milestone.id)}
                className={`hud-panel hud-panel-interactive journey-node ${
                  isSelected ? 'is-selected' : ''
                }`}
                data-cursor="STEP"
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.64rem',
                    letterSpacing: '0.18em',
                    color: 'var(--text-secondary)',
                    marginBottom: '0.6rem',
                  }}
                >
                  LOG // 0{index + 1}
                </div>
                <div className="journey-period">{milestone.period}</div>
                <h3
                  style={{
                    margin: '0.75rem 0 0.5rem',
                    fontSize: '1.08rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  {milestone.label}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {milestone.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div
          className="hud-panel reveal-item"
          style={{
            marginTop: '1.25rem',
            padding: '1.2rem 1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>
            <span
              className="font-mono"
              style={{
                fontSize: '0.66rem',
                letterSpacing: '0.18em',
                color: 'var(--acid)',
                textTransform: 'uppercase',
              }}
            >
              Active Milestone Readout // {selected.period}
            </span>
            <div className="font-serif" style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>
              {selected.realm}
            </div>
          </div>
          <div
            className="font-mono"
            style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}
          >
            Select any milestone node above to inspect trajectory.
          </div>
        </div>
      </div>
    </section>
  );
}
