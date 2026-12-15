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
      aria-label="03 Technical Skills Scene"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">03 // TECHNICAL SKILLS MATRIX</span>
          <span>CORE CAPABILITIES &amp; INTERACTIVE SYSTEM</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 960 }}>
          TECHNICAL <em>Capabilities.</em>
        </h2>

        <div className="skills-cosmic-grid">
          <div className="hud-curve-panel skills-orbit-stage reveal-item">
            <svg
              viewBox="0 0 380 380"
              style={{ width: '100%', maxWidth: 360, height: 'auto' }}
              role="img"
              aria-label="Interactive 7-skill neural constellation"
            >
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="rgba(107,184,255,0.22)"
                strokeDasharray="4 6"
              />
              <circle
                cx={center}
                cy={center}
                r={64}
                fill="rgba(10, 26, 62, 0.72)"
                stroke="rgba(107,184,255,0.45)"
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
                      stroke={highlighted ? '#6bb8ff' : 'rgba(107,184,255,0.16)'}
                      strokeWidth={highlighted ? 1.8 : 1}
                    />
                  );
                })
              )}

              <text
                x={center}
                y={center - 5}
                textAnchor="middle"
                fill="#eef5ff"
                fontSize="11"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                NIKITA
              </text>
              <text
                x={center}
                y={center + 14}
                textAnchor="middle"
                fill="#6bb8ff"
                fontSize="9"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                CAPABILITY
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
                      r={isSelected ? 20 : 14}
                      fill={isSelected ? 'rgba(107,184,255,0.34)' : 'rgba(6, 17, 40, 0.92)'}
                      stroke={isSelected ? '#eef5ff' : '#6bb8ff'}
                      strokeWidth={isSelected ? 2 : 1.2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      fill={isSelected ? '#eef5ff' : '#9ad4ff'}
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
                  letterSpacing: '0.16em',
                  color: 'var(--cyan)',
                }}
              >
                NODE {activeSkill.number} // {activeSkill.category}
                {activeSkill.levelLabel ? ` · ${activeSkill.levelLabel.toUpperCase()}` : ''}
              </div>
              <div
                className="font-display"
                style={{ fontSize: '1.45rem', marginTop: '0.25rem', color: 'var(--starlight)' }}
              >
                {activeSkill.name}
              </div>
              <p style={{ margin: '0.4rem 0 0', color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {activeSkill.focus}
              </p>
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
                    style={{ fontSize: '0.76rem', color: 'var(--cyan)', letterSpacing: '0.16em' }}
                  >
                    {skill.number}
                  </span>

                  <div>
                    <div
                      className="font-display"
                      style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)', fontWeight: 700 }}
                    >
                      {skill.name}
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}
                    >
                      {skill.levelLabel ?? skill.category}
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
