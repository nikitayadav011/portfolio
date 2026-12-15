import { worldConfig } from '../../data/worldConfig';

export function JourneyChapter() {
  return (
    <section
      id="journey"
      data-chapter="journey"
      className="chapter-section"
      aria-label="05 Professional Journey"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">05 // PROFESSIONAL JOURNEY</span>
          <span>EDUCATION &amp; INTERNSHIP MILESTONES</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 940 }}>
          ACADEMIC &amp; XR <em>Pathway.</em>
        </h2>

        <div className="timeline-wrapper reveal-item">
          <div className="timeline-spine-bar" aria-hidden="true" />
          <div className="timeline-rows">
            {worldConfig.journey.map((milestone, idx) => (
              <article key={milestone.id} className="timeline-row">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.64rem',
                    letterSpacing: '0.18em',
                    color: 'var(--text-dim)',
                    marginBottom: '0.65rem',
                  }}
                >
                  0{idx + 1} // {milestone.realm.toUpperCase()}
                </div>

                <div className="timeline-year">{milestone.period}</div>

                <h3
                  style={{
                    margin: '1rem 0 0.25rem',
                    fontSize: '1.18rem',
                    fontWeight: 600,
                    color: 'var(--starlight)',
                  }}
                >
                  {milestone.label}
                </h3>

                {milestone.institution ? (
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      color: 'var(--cyan)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {milestone.institution}
                  </div>
                ) : null}

                <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-muted)' }}>
                  {milestone.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
