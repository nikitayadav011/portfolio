import { useState } from 'react';
import { Code2, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';

export function ProjectsChapter() {
  const [activeProjectId, setActiveProjectId] = useState(worldConfig.projects[0].id);
  const [activeModeId, setActiveModeId] = useState('stage');
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  const project =
    worldConfig.projects.find((p) => p.id === activeProjectId) ?? worldConfig.projects[0];
  const activeMode =
    project.previewModes.find((m) => m.id === activeModeId) ?? project.previewModes[0];

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    setActiveModeId('stage');
    setLinkNotice(null);
  };

  return (
    <section
      id="projects"
      data-chapter="projects"
      className="chapter-section"
      aria-label="Section 05: Projects & Creations"
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 820 }}>
          <span className="eyebrow">SEC.05 // PROJECTS &amp; CREATIONS</span>
          <h2 className="chapter-heading">
            Ideas Are Meant To Be <em>Built.</em>
          </h2>
        </div>

        <div className="project-tabs reveal-item" role="tablist" aria-label="Featured Projects">
          {worldConfig.projects.map((item) => {
            const isActive = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectProject(item.id)}
                data-cursor="OPEN"
              >
                <span>[{item.number}]</span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="hud-panel project-showcase-grid reveal-item">
          <div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '0.85rem',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  color: 'var(--acid)',
                  textTransform: 'uppercase',
                }}
              >
                ARCHIVE {project.number} // INTERACTIVE VIEWPORT
              </span>

              <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                {project.previewModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveModeId(mode.id)}
                    style={{
                      padding: '0.35rem 0.72rem',
                      border:
                        activeMode.id === mode.id
                          ? '1px solid var(--acid)'
                          : '1px solid var(--line-subtle)',
                      background:
                        activeMode.id === mode.id
                          ? 'var(--acid)'
                          : 'rgba(10,11,13,0.9)',
                      color: activeMode.id === mode.id ? '#050506' : 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      fontWeight: activeMode.id === mode.id ? 600 : 400,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                    data-cursor="MODE"
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="project-stage-box parallax-stage">
              {activeMode.type === 'visual' ? (
                <img
                  src={project.placeholderImage}
                  alt={`${project.title} conceptual visual placeholder`}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}

              {activeMode.type === 'architecture' && activeMode.pillars ? (
                <div
                  className="spatial-lines"
                  style={{
                    padding: 'clamp(1.2rem, 3vw, 1.9rem)',
                    minHeight: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      color: 'var(--acid)',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Layers size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Concept Architecture
                  </div>
                  {activeMode.pillars.map((pillar, idx) => (
                    <div
                      key={pillar}
                      style={{
                        padding: '0.85rem 1rem',
                        border: '1px solid var(--line-subtle)',
                        background: 'rgba(10, 11, 13, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{ color: 'var(--acid)', fontSize: '0.72rem' }}
                      >
                        0{idx + 1}
                      </span>
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                        {pillar}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeMode.type === 'code' && activeMode.codeSnippet ? (
                <div
                  style={{
                    padding: 'clamp(1.2rem, 3vw, 1.9rem)',
                    minHeight: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      color: 'var(--acid)',
                      letterSpacing: '0.16em',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <Code2 size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    EXPLORATION SNIPPET // PYTHON
                  </div>
                  <pre
                    className="font-mono"
                    style={{
                      margin: 0,
                      padding: '1.15rem',
                      background: '#050506',
                      border: '1px solid var(--line-subtle)',
                      color: '#e5e7eb',
                      fontSize: '0.8rem',
                      lineHeight: 1.65,
                      overflowX: 'auto',
                    }}
                  >
                    <code>{activeMode.codeSnippet}</code>
                  </pre>
                </div>
              ) : null}
            </div>

            <p
              className="font-mono"
              style={{
                marginTop: '0.7rem',
                fontSize: '0.68rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.06em',
              }}
            >
              {activeMode.caption}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  color: 'var(--acid)',
                  textTransform: 'uppercase',
                }}
              >
                {project.category}
              </div>

              <h3
                className="font-display"
                style={{
                  margin: '0.5rem 0 0',
                  fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                  lineHeight: 1.08,
                  color: 'var(--text-primary)',
                }}
              >
                {project.title}
              </h3>

              {project.role ? (
                <div
                  className="font-serif"
                  style={{
                    marginTop: '0.4rem',
                    fontSize: '1.22rem',
                    fontStyle: 'italic',
                    color: 'var(--acid)',
                  }}
                >
                  Role: {project.role}
                </div>
              ) : null}

              <p style={{ marginTop: '0.95rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {project.description}
              </p>

              <div style={{ marginTop: '1.3rem' }}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.66rem',
                    letterSpacing: '0.16em',
                    color: 'var(--text-primary)',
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
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                  }}
                >
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.4rem',
                  marginTop: '1.3rem',
                }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono"
                    style={{
                      fontSize: '0.64rem',
                      letterSpacing: '0.08em',
                      padding: '0.32rem 0.65rem',
                      border: '1px solid var(--line-subtle)',
                      background: 'rgba(255,255,255,0.03)',
                      color: 'var(--metallic)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {project.externalLink ? (
              <div style={{ marginTop: '1.5rem' }}>
                {project.externalLink.isPlaceholder ? (
                  <>
                    <button
                      type="button"
                      className="action-btn action-btn-secondary"
                      onClick={() =>
                        setLinkNotice(
                          'Live URL is currently a configurable placeholder in src/data/worldConfig.ts.'
                        )
                      }
                      data-cursor="INFO"
                    >
                      <Sparkles size={14} />
                      <span>{project.externalLink.label}</span>
                    </button>
                    {linkNotice ? (
                      <p
                        className="font-mono"
                        style={{
                          marginTop: '0.6rem',
                          fontSize: '0.68rem',
                          color: 'var(--acid)',
                        }}
                      >
                        {linkNotice}
                      </p>
                    ) : null}
                  </>
                ) : (
                  <a
                    href={project.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn"
                    data-cursor="OPEN"
                  >
                    <span>{project.externalLink.label}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
