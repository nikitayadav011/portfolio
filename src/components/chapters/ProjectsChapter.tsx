import { ExternalLink } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';

export function ProjectsChapter() {
  return (
    <section
      id="work"
      data-chapter="work"
      className="chapter-section"
      aria-label="05 Selected Work and Projects"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">05 // WORK &amp; CREATIONS</span>
          <span>PROJECTS &amp; RESEARCH ARCHIVE</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 960 }}>
          IDEAS ARE MEANT TO BE <em>Built.</em>
        </h2>

        <div className="projects-stream">
          {worldConfig.projects.map((project) => (
            <article key={project.id} className="project-exhibit reveal-item">
              <div>
                <div className="project-visual-mask parallax-stage">
                  <img
                    src={project.visual}
                    alt={`${project.title} showcase visual`}
                    loading="lazy"
                    decoding="async"
                  />
                  {project.codeSnippet ? (
                    <pre className="project-code-panel">
                      <code>{project.codeSnippet}</code>
                    </pre>
                  ) : null}
                </div>
                <div
                  className="font-mono"
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '0.64rem',
                    letterSpacing: '0.08em',
                    color: 'var(--text-dim)',
                  }}
                >
                  {project.visualCaption}
                </div>
              </div>

              <div>
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    color: 'var(--lime)',
                    textTransform: 'uppercase',
                  }}
                >
                  <span>PROJECT {project.number}</span>
                  <span style={{ color: 'var(--text-dim)' }}>//</span>
                  <span style={{ color: 'var(--text-muted)' }}>{project.category}</span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    margin: '0.7rem 0 0',
                    fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                    lineHeight: 0.98,
                    letterSpacing: '-0.025em',
                    color: 'var(--text-warm)',
                  }}
                >
                  {project.title}
                </h3>

                <div
                  className="font-serif"
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '1.2rem',
                    fontStyle: 'italic',
                    color: 'var(--lime)',
                  }}
                >
                  Role: {project.role}
                </div>

                <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                  {project.description}
                </p>

                <div
                  style={{
                    marginTop: '1.35rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--rule-subtle)',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      letterSpacing: '0.16em',
                      color: 'var(--text-warm)',
                      textTransform: 'uppercase',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {project.highlightsLabel}
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.15rem',
                      display: 'grid',
                      gap: '0.35rem',
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                    }}
                  >
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginTop: '1.35rem',
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono"
                      style={{
                        fontSize: '0.62rem',
                        letterSpacing: '0.08em',
                        padding: '0.3rem 0.6rem',
                        border: '1px solid var(--rule-subtle)',
                        color: 'var(--text-warm)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.externalLink ? (
                  <div style={{ marginTop: '1.5rem' }}>
                    <a
                      href={project.externalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn action-btn-outline"
                      data-cursor="OPEN"
                    >
                      <span>{project.externalLink.label}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
