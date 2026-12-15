import { worldConfig } from '../../data/worldConfig';

interface SkillsChapterProps {
  activeSkillId: string | null;
  onSelectSkill: (skillId: string) => void;
}

export function SkillsChapter({ activeSkillId, onSelectSkill }: SkillsChapterProps) {
  return (
    <section
      id="skills"
      data-chapter="skills"
      className="chapter-section"
      aria-label="04 Skills and Technology"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">04 // SKILLS &amp; CAPABILITY</span>
          <span>TECHNICAL INDEX</span>
        </div>

        <h2 className="editorial-heading reveal-item" style={{ maxWidth: 920 }}>
          CURIOSITY TURNS INTO <em>Capability.</em>
        </h2>

        <div className="skills-index-list reveal-item" role="list">
          {worldConfig.skills.map((skill) => {
            const isActive = activeSkillId === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                role="listitem"
                onMouseEnter={() => onSelectSkill(skill.id)}
                onFocus={() => onSelectSkill(skill.id)}
                onClick={() => onSelectSkill(skill.id)}
                className={`skill-index-row ${isActive ? 'is-active' : ''}`}
                data-cursor="LOCK"
              >
                <span
                  className="font-mono"
                  style={{ fontSize: '0.78rem', color: 'var(--lime)', letterSpacing: '0.16em' }}
                >
                  {skill.number}
                </span>

                <div>
                  <div
                    className="font-display"
                    style={{ fontSize: 'clamp(1.1rem, 2vw, 1.45rem)', fontWeight: 700 }}
                  >
                    {skill.name}
                  </div>
                  {skill.levelLabel ? (
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.62rem', color: 'var(--lime)', marginTop: '0.2rem' }}
                    >
                      {skill.levelLabel}
                    </div>
                  ) : null}
                </div>

                <span
                  className="skill-index-desc"
                  style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}
                >
                  {skill.focus}
                </span>

                <span className="skill-index-bar" aria-hidden="true">
                  <span className="skill-index-pulse" />
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.14em',
                      color: isActive ? 'var(--lime)' : 'var(--text-dim)',
                    }}
                  >
                    {isActive ? 'ACTIVE' : 'INDEX'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
