import { ArrowDownRight, Briefcase, Compass } from 'lucide-react';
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

            <p className="enter-stack-line reveal-item">{brand.heroStackLine}</p>

            <p className="enter-motto reveal-item">&ldquo;{brand.motto}&rdquo;</p>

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

              <button
                type="button"
                className="action-btn action-btn-outline"
                onClick={onStartJourney}
                data-cursor="EXPLORE"
              >
                <Compass size={14} />
                <span>Explore Universe</span>
                <ArrowDownRight size={14} />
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
          <span>Scroll to explore the architecture</span>
        </button>
      </div>
    </section>
  );
}
