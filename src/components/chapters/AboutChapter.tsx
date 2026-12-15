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
      aria-label="02 About Nikita Yadav"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">02 // ABOUT</span>
          <span>IDENTITY &amp; ACADEMIC FOUNDATIONS</span>
        </div>

        <div className={`about-grid ${hasSecondary ? '' : 'is-single'}`}>
          <div className="tech-panel about-hud-card reveal-item">
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                color: 'var(--cyan)',
                marginBottom: '0.6rem',
              }}
            >
              {profile.displayName} // {profile.roleTitle.toUpperCase()}
            </div>

            <h2 className="editorial-heading">
              {profile.fullName.toUpperCase()} <em>// Profile.</em>
            </h2>

            <p className="about-quote">&ldquo;{profile.tagline}&rdquo;</p>

            <p
              style={{
                marginTop: '1.25rem',
                marginBottom: 0,
                color: 'var(--white)',
                fontSize: '0.98rem',
                lineHeight: 1.7,
              }}
            >
              {profile.aboutText}
            </p>

            <div className="about-meta-ledger">
              <div className="about-meta-row">
                <span className="about-meta-key">Education</span>
                <span className="about-meta-val">{profile.education}</span>
              </div>
              <div className="about-meta-row">
                <span className="about-meta-key">College</span>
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

            <p className="about-secondary-note">{profile.secondaryInterestsNote}</p>
          </div>

          {hasSecondary ? (
            <div
              className="reveal-item parallax-stage"
              style={{ justifySelf: 'end', width: '100%' }}
            >
              <ModularPortrait
                slot={profile.media.secondaryPortrait}
                variant="editorial"
                metaRight={`BCA AI · ${profile.graduationYear}`}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
