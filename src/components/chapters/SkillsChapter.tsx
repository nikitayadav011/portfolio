import { worldConfig } from '../../data/worldConfig';

interface SkillsChapterProps {
  activeSkillId: string | null;
  onSelectSkill: (skillId: string) => void;
}

export function SkillsChapter({ activeSkillId, onSelectSkill }: SkillsChapterProps) {
  const activeSkill =
    worldConfig.skills.find((s) => s.id === activeSkillId) ?? worldConfig.skills[0];

  const center = 190;
  const radius = 122;
  const coords = worldConfig.skills.map((skill) => {
    const rad = ((skill.orbitAngle - 90) * Math.PI) / 180;
    return {
      ...skill,
      x: center + Math.cos(rad) * radius,
      y: center + Math.sin(rad) * radius,
    };
  });

  return (
    <section
      id="skills"
      data-chapter="skills"
      className="chapter-section"
      aria-label="03 Technical Skills"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">03 // TECHNICAL SKILLS</span>
          <span>INTERACTIVE CONSTELLATION &amp; CODE SYSTEM</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 960 }}>
          TECHNICAL <em>Capabilities.</em>
        </h2>

        <div className="skills-cosmic-grid">
          <div className="tech-panel skills-orbit-stage reveal-item">
            <svg
              viewBox="0 0 380 380"
              style={{ width: '100%', maxWidth: 340, height: 'auto' }}
              role="img"
              aria-label="Interactive 7-skill neural constellation"
            >
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="rgba(34, 211, 238, 0.24)"
                strokeDasharray="4 6"
              />
              <circle
                cx={center}
                cy={center}
                r={60}
                fill="rgba(6, 11, 30, 0.85)"
                stroke="rgba(139, 92, 246, 0.55)"
              />

              {coords.map((node) =>
                node.connections.map((targetId) => {
                  const target = coords.find((n) => n.id === targetId);
                  if (!target) return null;
                  const highlighted =
                    activeSkill.id === node.id || activeSkill.id === target.id;
                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={highlighted ? '#22d3ee' : 'rgba(139, 92, 246, 0.22)'}
                      strokeWidth={highlighted ? 1.8 : 1}
                    />
                  );
                })
              )}

              <text
                x={center}
                y={center - 5}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="11"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                NIKKSS
              </text>
              <text
                x={center}
                y={center + 14}
                textAnchor="middle"
                fill="#22d3ee"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                TECH ORBIT
              </text>

              {coords.map((node) => {
                const isSelected = activeSkill.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => onSelectSkill(node.id)}
                    onMouseEnter={() => onSelectSkill(node.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 21 : 15}
                      fill={isSelected ? 'rgba(34, 211, 238, 0.26)' : 'rgba(6, 11, 30, 0.94)'}
                      stroke={isSelected ? '#22d3ee' : '#8b5cf6'}
                      strokeWidth={isSelected ? 2 : 1.25}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      fill={isSelected ? '#f8fafc' : '#a78bfa'}
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                    >
                      {node.number}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div
              style={{
                width: '100%',
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--rule-subtle)',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '0.64rem',
                  letterSpacing: '0.15em',
                  color: 'var(--cyan)',
                }}
              >
                NODE {activeSkill.number} // {activeSkill.category}
                {activeSkill.levelLabel ? ` · ${activeSkill.levelLabel.toUpperCase()}` : ''}
              </div>
              <div
                className="font-display"
                style={{ fontSize: '1.42rem', marginTop: '0.28rem', color: 'var(--white)' }}
              >
                {activeSkill.name}
              </div>
              <p style={{ margin: '0.4rem 0 0', color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {activeSkill.focus}
              </p>

              <pre className="skill-terminal-preview" aria-label="Skill syntax sample">
                <code>{activeSkill.codePreview}</code>
              </pre>
            </div>
          </div>

          <div className="skills-index-list reveal-item" role="list">
            {worldConfig.skills.map((skill) => {
              const isActive = activeSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  role="listitem"
                  onMouseEnter={() => onSelectSkill(skill.id)}
                  onFocus={() => onSelectSkill(skill.id)}
                  onClick={() => onSelectSkill(skill.id)}
                  className={`skill-index-row ${isActive ? 'is-active' : ''}`}
                  data-cursor={skill.number}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.76rem', color: 'var(--cyan)', letterSpacing: '0.14em' }}
                  >
                    {skill.number}
                  </span>

                  <div>
                    <div
                      className="font-display"
                      style={{ fontSize: 'clamp(1.02rem, 1.8vw, 1.32rem)', fontWeight: 700 }}
                    >
                      {skill.name}
                    </div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.6rem',
                        color: 'var(--text-muted)',
                        marginTop: '0.18rem',
                      }}
                    >
                      {skill.category}
                      {skill.levelLabel ? ` · ${skill.levelLabel}` : ''}
                    </div>
                  </div>

                  <span className="skill-pulse-bar" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
