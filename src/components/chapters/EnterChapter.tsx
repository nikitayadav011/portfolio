import { ArrowDownRight, Briefcase, Rocket } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { NikitaAvatar } from '../three/NikitaAvatar';

interface EnterChapterProps {
  onStartJourney: () => void;
  onHireMe: () => void;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function EnterChapter({
  onStartJourney,
  onHireMe,
  scrollProgressRef,
  reducedMotion,
}: EnterChapterProps) {
  const { brand, model3D } = worldConfig;

  return (
    <section
      id="home"
      data-chapter="home"
      className="chapter-section enter-stage"
      aria-label="01 Opening Scene and 3D Avatar"
    >
      <div className="chapter-inner">
        <div className="enter-layout">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>01 // {brand.hudLocationTag}</span>
            </div>

            <h1 className="enter-wordmark reveal-item">{brand.monogram}</h1>

            <div className="enter-identity reveal-item">
              {brand.fullName} · {brand.roleTitle}
            </div>

            <p className="enter-tagline reveal-item">&ldquo;{brand.tagline}&rdquo;</p>

            <p className="enter-focus-line reveal-item">{brand.heroSubtitle}</p>

            <div className="enter-cta-row reveal-item">
              <button
                type="button"
                className="action-btn"
                onClick={onStartJourney}
                data-cursor="START"
              >
                <Rocket size={14} />
                <span>Start the Journey</span>
                <ArrowDownRight size={14} />
              </button>

              <button
                type="button"
                className="action-btn action-btn-outline"
                onClick={onHireMe}
                data-cursor="HIRE"
              >
                <Briefcase size={14} />
                <span>Hire Me</span>
              </button>
            </div>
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
          onClick={onStartJourney}
          className="scroll-cue"
          data-cursor="SCROLL"
        >
          <span className="scroll-cue-line" />
          <span>Scroll to travel through the portfolio</span>
        </button>
      </div>
    </section>
  );
}
