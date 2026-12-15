import { ArrowDownRight, Briefcase, Mail } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { NikitaAvatar } from '../three/NikitaAvatar';

interface EnterChapterProps {
  onEnterWorld: () => void;
  onHireMe: () => void;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function EnterChapter({
  onEnterWorld,
  onHireMe,
  scrollProgressRef,
  reducedMotion,
}: EnterChapterProps) {
  const { brand, profile, connect, model3D } = worldConfig;
  const primaryPhoto = profile.media.primaryPortrait;
  const hasPrimaryPhoto = primaryPhoto.enabled && Boolean(primaryPhoto.src);

  return (
    <section
      id="home"
      data-chapter="home"
      className="chapter-section enter-stage"
      aria-label="01 Home and Hero"
    >
      <div className="chapter-inner">
        <div className="enter-layout">
          <div>
            <div className="hero-status-strip">
              <span className="hero-pulse-dot" aria-hidden="true" />
              <span>01 // {brand.worldName}</span>
            </div>

            <h1 className="enter-wordmark reveal-item">{brand.monogram}</h1>

            <div className="enter-fullname reveal-item">
              {profile.fullName} — {profile.education}
            </div>

            <p className="enter-intro-lead reveal-item">{brand.heroIntro}</p>

            <div className="hero-telemetry-grid reveal-item">
              <div className="hero-telemetry-cell">
                <span className="hero-telemetry-label">LOCATION</span>
                <span className="hero-telemetry-val">JAIPUR, IN</span>
              </div>
              <div className="hero-telemetry-cell">
                <span className="hero-telemetry-label">DISCIPLINE</span>
                <span className="hero-telemetry-val">AI / XR / WEB</span>
              </div>
              <div className="hero-telemetry-cell">
                <span className="hero-telemetry-label">STATUS</span>
                <span className="hero-telemetry-val" style={{ color: 'var(--lime)' }}>
                  OPEN TO ROLES
                </span>
              </div>
            </div>

            <div className="enter-cta-row reveal-item">
              <button
                type="button"
                className="action-btn"
                onClick={onHireMe}
                data-cursor="HIRE"
              >
                <Briefcase size={14} />
                <span>Hire Me</span>
              </button>

              <a
                href={connect.mailtoHref}
                className="action-btn action-btn-outline"
                data-cursor="EMAIL"
              >
                <Mail size={14} />
                <span>Email Me</span>
              </a>

              <button
                type="button"
                className="action-btn action-btn-outline"
                onClick={onEnterWorld}
                data-cursor="ENTER"
              >
                <span>Explore</span>
                <ArrowDownRight size={14} />
              </button>
            </div>

            {hasPrimaryPhoto ? (
              <div className="hero-photo-companion reveal-item">
                <img
                  src={primaryPhoto.src}
                  alt={primaryPhoto.alt}
                  loading="eager"
                  decoding="async"
                />
                <div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.6rem', letterSpacing: '0.16em', color: 'var(--lime)' }}
                  >
                    {primaryPhoto.label}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {brand.tagline}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="enter-avatar-col reveal-item">
            <NikitaAvatar
              modelUrl={model3D.url}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onEnterWorld}
          className="scroll-cue"
          data-cursor="SCROLL"
        >
          <span className="scroll-cue-line" />
          <span>Scroll to enter story // 01 → 08</span>
        </button>
      </div>
    </section>
  );
}
