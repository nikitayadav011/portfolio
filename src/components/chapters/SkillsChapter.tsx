import { worldConfig } from '../../data/worldConfig';

interface SkillsChapterProps {
  activeSkillId: string | null;
  onSelectSkill: (skillId: string) => void;
}

export function SkillsChapter({ activeSkillId, onSelectSkill }: SkillsChapterProps) {
  const activeSkill =
    worldConfig.skills.find((s) => s.id === activeSkillId) ?? worldConfig.skills[0];

  const center = 180;
  const radius = 112;
  const nodeCoords = worldConfig.skills.map((skill) => {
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
      aria-label="Section 04: Skills & Technology"
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 780 }}>
          <span className="eyebrow">SEC.04 // TECHNOLOGY MATRIX</span>
          <h2 className="chapter-heading">
            Curiosity Turns Into <em>Capability.</em>
          </h2>
        </div>

        <div className="skills-layout">
          <div className="hud-panel orbit-svg-wrap reveal-item">
            <svg
              viewBox="0 0 360 360"
              style={{ width: '100%', maxWidth: 340, height: 'auto' }}
              role="img"
              aria-label="Interactive technology constellation"
            >
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeDasharray="3 6"
              />
              <rect
                x={center - 46}
                y={center - 46}
                width={92}
                height={92}
                fill="rgba(16,18,22,0.9)"
                stroke="rgba(215,255,0,0.45)"
                transform={`rotate(45 ${center} ${center})`}
              />

              {nodeCoords.map((node) =>
                node.connections.map((targetId) => {
                  const target = nodeCoords.find((n) => n.id === targetId);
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
                      stroke={highlighted ? '#d7ff00' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={highlighted ? 1.6 : 1}
                    />
                  );
                })
              )}

              <text
                x={center}
                y={center - 4}
                textAnchor="middle"
                fill="#f3f4f6"
                fontSize="11"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                NIKKSS
              </text>
              <text
                x={center}
                y={center + 13}
                textAnchor="middle"
                fill="#d7ff00"
                fontSize="9"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                MATRIX
              </text>

              {nodeCoords.map((node) => {
                const isSelected = activeSkill.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => onSelectSkill(node.id)}
                    onMouseEnter={() => onSelectSkill(node.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={node.x - (isSelected ? 15 : 11)}
                      y={node.y - (isSelected ? 15 : 11)}
                      width={isSelected ? 30 : 22}
                      height={isSelected ? 30 : 22}
                      fill={isSelected ? 'rgba(215,255,0,0.22)' : 'rgba(10,11,13,0.95)'}
                      stroke={isSelected ? '#d7ff00' : 'rgba(255,255,255,0.4)'}
                      strokeWidth={isSelected ? 1.8 : 1}
                    />
                    <rect
                      x={node.x - 3}
                      y={node.y - 3}
                      width={6}
                      height={6}
                      fill={isSelected ? '#d7ff00' : '#f3f4f6'}
                    />
                  </g>
                );
              })}
            </svg>

            <div
              style={{
                width: '100%',
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--line-subtle)',
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  color: 'var(--acid)',
                  textTransform: 'uppercase',
                }}
              >
                Selected Node
                {activeSkill.levelLabel ? ` // ${activeSkill.levelLabel}` : ''}
              </div>
              <div className="font-display" style={{ fontSize: '1.35rem', marginTop: '0.25rem' }}>
                {activeSkill.name}
              </div>
              <p style={{ margin: '0.4rem 0 0', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                {activeSkill.focus}
              </p>
            </div>
          </div>

          <div className="reveal-item">
            <div className="skills-pill-grid">
              {worldConfig.skills.map((skill) => {
                const isActive = activeSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => onSelectSkill(skill.id)}
                    onClick={() => onSelectSkill(skill.id)}
                    className={`skill-chip ${isActive ? 'is-active' : ''}`}
                    data-cursor="NODE"
                  >
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.62rem',
                        letterSpacing: '0.14em',
                        color: 'var(--acid)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {skill.levelLabel ?? 'Core Capability'}
                    </div>
                    <div
                      style={{
                        fontSize: '1.02rem',
                        fontWeight: 600,
                        marginTop: '0.35rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {skill.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <p
              className="font-mono"
              style={{
                marginTop: '1.15rem',
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.06em',
              }}
            >
              Hover or select any capability node to lock onto its 3D coordinate in the backdrop.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
