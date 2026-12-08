import { GraduationCap, MapPin, User } from 'lucide-react';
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
      aria-label="Section 02: About Me"
    >
      <div className="chapter-inner">
        <div className={`about-grid ${hasSecondary ? '' : 'is-single'}`}>
          {hasSecondary ? (
            <div className="reveal-item parallax-stage">
              <ModularPortrait
                slot={profile.media.secondaryPortrait}
                variant="editorial"
                metaRight="OPTIONAL SLOT"
              />
            </div>
          ) : null}

          <div className="reveal-item">
            <span className="eyebrow">SEC.02 // WHO AM I?</span>
            <h2 className="chapter-heading">
              Behind The Ideas, <em>There&apos;s Me.</em>
            </h2>

            <div className="dossier-grid">
              <div className="dossier-item">
                <div className="dossier-label">
                  <User size={11} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Identity
                </div>
                <div className="dossier-value">
                  {profile.fullName} ({profile.displayName})
                </div>
              </div>

              <div className="dossier-item">
                <div className="dossier-label">
                  <MapPin size={11} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Location
                </div>
                <div className="dossier-value">{profile.location}</div>
              </div>

              <div className="dossier-item" style={{ gridColumn: '1 / -1' }}>
                <div className="dossier-label">
                  <GraduationCap size={11} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Education · Class of {profile.graduationYear}
                </div>
                <div className="dossier-value">
                  {profile.education} — {profile.college}
                </div>
              </div>
            </div>

            <div
              className="hud-panel"
              style={{
                marginTop: '1.3rem',
                padding: 'clamp(1.25rem, 2.5vw, 1.85rem)',
              }}
            >
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    margin: index === 0 ? 0 : '0.85rem 0 0',
                    color:
                      index === profile.aboutParagraphs.length - 1
                        ? 'var(--acid)'
                        : 'var(--text-secondary)',
                    fontSize: index === profile.aboutParagraphs.length - 1 ? '1.12rem' : '0.97rem',
                    fontFamily:
                      index === profile.aboutParagraphs.length - 1
                        ? 'var(--font-serif)'
                        : 'var(--font-sans)',
                    fontStyle:
                      index === profile.aboutParagraphs.length - 1 ? 'italic' : 'normal',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
