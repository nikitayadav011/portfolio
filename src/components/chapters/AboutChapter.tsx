import { worldConfig } from '../../data/worldConfig';
import { ModularPortrait } from '../common/ModularPortrait';

export function AboutChapter() {
  const { profile } = worldConfig;
  const hasSecondary =
    profile.media.secondaryPortrait.enabled && Boolean(profile.media.secondaryPortrait.src);

  return (
    <section
      id="about"
      data-chapter="about"
      className="chapter-section"
      aria-label="02 About Scene"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">02 // ABOUT OBSERVATORY</span>
          <span>IDENTITY &amp; ACADEMIC FOUNDATIONS</span>
        </div>

        <div className={`about-grid ${hasSecondary ? '' : 'is-single'}`}>
          <div className="hud-curve-panel about-hud-card reveal-item">
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: 'var(--cyan)',
                marginBottom: '0.6rem',
              }}
            >
              {profile.roleTitle.toUpperCase()}
            </div>

            <h2 className="editorial-heading">{profile.fullName.toUpperCase()}</h2>

            <p className="about-quote">&ldquo;{profile.quote}&rdquo;</p>

            <div className="about-meta-ledger">
              <div className="about-meta-row">
                <span className="about-meta-key">Degree</span>
                <span className="about-meta-val">{profile.education}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Institution</span>
                <span className="about-meta-val">{profile.college}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Graduation</span>
                <span className="about-meta-val">Graduated {profile.graduationYear}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Location</span>
                <span className="about-meta-val">{profile.location}</span>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'grid', gap: '0.85rem' }}>
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {hasSecondary ? (
            <div className="reveal-item parallax-stage" style={{ justifySelf: 'end', width: '100%' }}>
              <ModularPortrait
                slot={profile.media.secondaryPortrait}
                variant="editorial"
                metaRight="GRADUATED 2025"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
