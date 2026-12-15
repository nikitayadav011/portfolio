import { ExternalLink } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';

export function ProjectsChapter() {
  return (
    <section
      id="work"
      data-chapter="work"
      className="chapter-section"
      aria-label="04 Projects Scene"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">04 // FEATURED PROJECTS</span>
          <span>PERSPECTIVE GRID ENVIRONMENTS</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 960 }}>
          BUILT <em>Experiences.</em>
        </h2>

        <div className="projects-stream">
          {worldConfig.projects.map((project) => (
            <article key={project.id} className="hud-curve-panel project-exhibit reveal-item">
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.16em',
                    color: 'var(--cyan)',
                    marginBottom: '0.7rem',
                  }}
                >
                  {project.environmentTag}
                </div>

                <div className="project-visual-mask parallax-stage">
                  <img
                    src={project.visual}
                    alt={`${project.title} visual stage`}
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
                    marginTop: '0.6rem',
                    fontSize: '0.62rem',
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
                    gap: '0.65rem',
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    color: 'var(--cyan)',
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
                    margin: '0.65rem 0 0',
                    fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)',
                    lineHeight: 0.98,
                    letterSpacing: '-0.02em',
                    color: 'var(--starlight)',
                  }}
                >
                  {project.title}
                </h3>

                <div
                  className="font-serif"
                  style={{
                    marginTop: '0.45rem',
                    fontSize: '1.18rem',
                    fontStyle: 'italic',
                    color: 'var(--cyan-bright)',
                  }}
                >
                  {project.role}
                </div>

                <p style={{ marginTop: '0.95rem', color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                  {project.description}
                </p>

                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--rule-subtle)',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      letterSpacing: '0.16em',
                      color: 'var(--starlight)',
                      textTransform: 'uppercase',
                      marginBottom: '0.6rem',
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
                        padding: '0.32rem 0.62rem',
                        border: '1px solid var(--rule-subtle)',
                        background: 'rgba(10, 26, 62, 0.5)',
                        color: 'var(--cyan-bright)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.externalLink ? (
                  <div style={{ marginTop: '1.45rem' }}>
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
