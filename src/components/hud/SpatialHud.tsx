import { useEffect, useState } from 'react';
import { Compass, Volume2, VolumeX, X } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import type { ChapterId } from '../../types/world';
import { ambientSound } from '../../utils/ambientSound';
import './hud.css';

interface SpatialHudProps {
  activeChapter: ChapterId;
  scrollProgress: number;
  onNavigateChapter: (id: ChapterId) => void;
}

export function SpatialHud({
  activeChapter,
  scrollProgress,
  onNavigateChapter,
}: SpatialHudProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const currentMeta =
    worldConfig.chapters.find((c) => c.id === activeChapter) ?? worldConfig.chapters[0];
  const depthPct = String(Math.round(scrollProgress * 100)).padStart(3, '0');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleToggleSound = () => {
    const next = ambientSound.toggle();
    setSoundOn(next);
    if (next) {
      ambientSound.playChime(528);
    }
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: ChapterId
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    ambientSound.playChime(594);
    onNavigateChapter(id);
  };

  return (
    <>
      <div className="scroll-hairline-track" aria-hidden="true">
        <div
          className="scroll-hairline-fill"
          style={{ transform: `scaleX(${Math.max(0.03, scrollProgress)})` }}
        />
      </div>

      <header className="hud-header" role="banner">
        <a
          href="#home"
          className="hud-brand"
          onClick={(e) => handleAnchorClick(e, 'home')}
          data-cursor="HOME"
          aria-label="Return to Home section"
        >
          <span className="hud-emblem" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <polygon
                points="12,2 22,12 12,22 2,12"
                stroke="#F3F4F6"
                strokeWidth="1.5"
              />
              <rect x="9.5" y="9.5" width="5" height="5" fill="#D7FF00" />
            </svg>
          </span>
          <span className="hud-brand-text">
            <span className="hud-brand-title">{worldConfig.brand.monogram}</span>
            <span className="hud-brand-coord">{currentMeta.spatialCoord}</span>
          </span>
        </a>

        <nav className="hud-quick-nav" aria-label="Floating Section Navigation">
          {worldConfig.chapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`hud-quick-link ${activeChapter === chapter.id ? 'is-active' : ''}`}
              onClick={(e) => handleAnchorClick(e, chapter.id)}
              data-cursor="GOTO"
            >
              {chapter.navLabel}
            </a>
          ))}
        </nav>

        <div className="hud-actions">
          <div className="hud-telemetry-pill" aria-hidden="true">
            <span style={{ color: 'var(--acid)' }}>●</span>
            <span>DEPTH {depthPct}%</span>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="hud-icon-btn"
            style={{ borderColor: 'var(--acid)', color: 'var(--acid)' }}
            data-cursor="HIRE"
          >
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
            data-cursor="AUDIO"
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hud-sound-label">{soundOn ? 'Audio On' : 'Audio'}</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open World Chapter Index"
            data-cursor="INDEX"
          >
            <Compass size={14} />
            <span>Index</span>
          </button>
        </div>
      </header>

      <nav className="hud-mobile-dock" aria-label="Mobile Section Anchors">
        {worldConfig.chapters.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={`hud-quick-link ${activeChapter === chapter.id ? 'is-active' : ''}`}
            onClick={(e) => handleAnchorClick(e, chapter.id)}
          >
            {chapter.navLabel}
          </a>
        ))}
      </nav>

      <aside className="spatial-rail" aria-label="Section scroll telemetry">
        {worldConfig.chapters.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={`spatial-rail-btn ${activeChapter === chapter.id ? 'is-active' : ''}`}
            onClick={(e) => handleAnchorClick(e, chapter.id)}
            aria-label={`Scroll to ${chapter.navLabel}`}
            data-cursor={chapter.number}
          >
            <span className="spatial-rail-label">
              {chapter.number} // {chapter.navLabel}
            </span>
            <span className="spatial-rail-tick" />
          </a>
        ))}
      </aside>

      {menuOpen ? (
        <div
          className="index-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="The World of Nikkss Directory"
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              maxWidth: 1240,
              width: '100%',
              margin: '0 auto',
            }}
          >
            <div>
              <span className="eyebrow">Single-Page Telemetry Directory</span>
              <div
                className="font-display"
                style={{ fontSize: '1.15rem', letterSpacing: '0.18em', marginTop: '0.35rem' }}
              >
                {worldConfig.brand.worldName}
              </div>
            </div>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close chapter index"
              data-cursor="CLOSE"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>

          <div className="index-grid">
            {worldConfig.chapters.map((chapter) => {
              const isCurrent = chapter.id === activeChapter;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className={`index-card ${isCurrent ? 'is-active' : ''}`}
                  onClick={(e) => handleAnchorClick(e, chapter.id)}
                  data-cursor="JUMP"
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.66rem',
                      letterSpacing: '0.18em',
                      color: 'var(--acid)',
                    }}
                  >
                    SEC.{chapter.number} // {chapter.navLabel.toUpperCase()}
                  </div>
                  <div
                    className="font-display"
                    style={{ fontSize: '1.2rem', marginTop: '0.55rem', lineHeight: 1.2 }}
                  >
                    {chapter.title}
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--text-secondary)',
                      marginTop: '0.45rem',
                    }}
                  >
                    {chapter.subtitle}
                  </div>
                </a>
              );
            })}
          </div>

          <div
            className="font-mono"
            style={{
              maxWidth: 1240,
              width: '100%',
              margin: '0 auto',
              fontSize: '0.7rem',
              letterSpacing: '0.14em',
              color: 'var(--text-secondary)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <span>{worldConfig.brand.tagline}</span>
            <span>{worldConfig.brand.hudLocationTag}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
