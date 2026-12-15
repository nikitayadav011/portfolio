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
      aria-label="02 About Me"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">02 // ABOUT ME</span>
          <span>IDENTITY &amp; FOUNDATIONS</span>
        </div>

        <div className={`about-grid ${hasSecondary ? '' : 'is-single'}`}>
          <div className="reveal-item">
            <h2 className="editorial-heading">
              CURIOUS BY NATURE. <em>Creative By Instinct.</em>
            </h2>

            <p className="about-lead">{profile.summaryLine}</p>

            <div className="about-meta-ledger">
              <div className="about-meta-row">
                <span className="about-meta-key">Location</span>
                <span className="about-meta-val">{profile.location}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Education</span>
                <span className="about-meta-val">{profile.fullDegree}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Institution</span>
                <span className="about-meta-val">
                  {profile.college} · Graduated {profile.graduationYear}
                </span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">Interests</span>
                <span className="about-meta-val">
                  Technology, Dance, Creativity &amp; Continuous Learning
                </span>
              </div>
            </div>

            <div style={{ marginTop: '1.75rem', display: 'grid', gap: '0.9rem', maxWidth: 680 }}>
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index} style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.96rem' }}>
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
                metaRight="JAIPUR // 2025"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
