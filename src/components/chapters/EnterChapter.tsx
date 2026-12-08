import { ArrowDownRight, Move3d, Sparkles } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { ModularPortrait } from '../common/ModularPortrait';

interface EnterChapterProps {
  onEnterWorld: () => void;
}

export function EnterChapter({ onEnterWorld }: EnterChapterProps) {
  const { brand, profile } = worldConfig;
  const hasPrimary = profile.media.primaryPortrait.enabled && Boolean(profile.media.primaryPortrait.src);

  return (
    <section
      id="home"
      data-chapter="home"
      className="chapter-section enter-stage"
      aria-label="Section 01: Home"
    >
      <div className="chapter-inner">
        <div className={`enter-layout ${hasPrimary ? '' : 'is-single'}`}>
          <div>
            <div className="eyebrow">SEC.01 // {brand.worldName}</div>

            <h1 className="enter-wordmark reveal-item">{brand.monogram}</h1>

            <p className="enter-tagline reveal-item">{brand.tagline}</p>

            <p className="enter-subline reveal-item">{brand.supportingStatement}</p>

            <p className="enter-intro reveal-item">{brand.introLine}</p>

            <div className="enter-cta-row reveal-item">
              <button
                type="button"
                className="action-btn"
                onClick={onEnterWorld}
                data-cursor="ENTER"
              >
                <Sparkles size={15} />
                <span>Enter My World</span>
                <ArrowDownRight size={15} />
              </button>

              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.66rem',
                  letterSpacing: '0.14em',
                  color: 'var(--text-secondary)',
                }}
              >
                <Move3d size={14} style={{ color: 'var(--acid)' }} />
                DRAG SPACE TO ROTATE 3D CORE
              </span>
            </div>
          </div>

          {hasPrimary ? (
            <div className="enter-portrait-col reveal-item parallax-stage">
              <ModularPortrait
                slot={profile.media.primaryPortrait}
                variant="hero"
                priority
                metaRight="JPR // 2025"
              />
            </div>
          ) : null}
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span className="scroll-cue-line" />
          <span>Scroll continuous experience // 01 → 08</span>
        </div>
      </div>
    </section>
  );
}
