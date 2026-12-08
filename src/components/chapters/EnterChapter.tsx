import { ArrowDownRight, Briefcase, Mail, Sparkles } from 'lucide-react';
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
      aria-label="Section 01: Home & Hero"
    >
      <div className="chapter-inner">
        <div className="enter-layout">
          <div>
            <div className="eyebrow">SEC.01 // {brand.worldName}</div>

            <h1 className="enter-wordmark reveal-item">{brand.monogram}</h1>

            <div
              className="font-mono reveal-item"
              style={{
                marginTop: '0.75rem',
                fontSize: '0.76rem',
                letterSpacing: '0.2em',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
              }}
            >
              {profile.fullName} · {profile.location}
            </div>

            <p className="enter-tagline reveal-item">{brand.tagline}</p>

            <p className="enter-subline reveal-item">{brand.supportingStatement}</p>

            <p className="enter-intro reveal-item">{brand.introLine}</p>

            <div className="enter-cta-row reveal-item">
              <button
                type="button"
                className="action-btn"
                onClick={onHireMe}
                data-cursor="HIRE"
              >
                <Briefcase size={15} />
                <span>Hire Me</span>
              </button>

              <button
                type="button"
                className="action-btn action-btn-secondary"
                onClick={onEnterWorld}
                data-cursor="ENTER"
              >
                <Sparkles size={15} />
                <span>Explore World</span>
                <ArrowDownRight size={15} />
              </button>

              <a
                href={connect.mailtoHref}
                className="action-btn action-btn-secondary"
                data-cursor="EMAIL"
              >
                <Mail size={15} />
                <span>Email Me</span>
              </a>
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
                    style={{ fontSize: '0.62rem', letterSpacing: '0.14em', color: 'var(--acid)' }}
                  >
                    {primaryPhoto.label}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                    {profile.education}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="enter-portrait-col reveal-item">
            <NikitaAvatar
              modelUrl={model3D.url}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
              fallbackPortraitSrc={hasPrimaryPhoto ? primaryPhoto.src : undefined}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onEnterWorld}
          className="scroll-cue"
          style={{ background: 'transparent', border: 0, cursor: 'pointer', padding: 0 }}
          data-cursor="SCROLL"
        >
          <span className="scroll-cue-line" />
          <span>Scroll continuous experience // 01 → 08</span>
        </button>
      </div>
    </section>
  );
}
