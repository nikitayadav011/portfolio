import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import type { ChapterId } from '../../types/world';
import { ambientSound } from '../../utils/ambientSound';
import './hud.css';

interface SpatialHudProps {
  activeChapter: ChapterId;
  scrollProgress: number;
  onNavigateChapter: (id: ChapterId) => void;
}

function formatJaipurTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function SpatialHud({
  activeChapter,
  scrollProgress,
  onNavigateChapter,
}: SpatialHudProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [istTime, setIstTime] = useState<string>(() => formatJaipurTime());

  const currentMeta =
    worldConfig.chapters.find((c) => c.id === activeChapter) ?? worldConfig.chapters[0];
  const topNavChapters = worldConfig.chapters.filter((c) => c.showInTopNav);
  const depthPct = String(Math.round(scrollProgress * 100)).padStart(3, '0');

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatJaipurTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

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
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polygon
                points="12,2 22,12 12,22 2,12"
                stroke="#F2EFE9"
                strokeWidth="1.5"
              />
              <rect x="9.5" y="9.5" width="5" height="5" fill="#CCFF00" />
            </svg>
          </span>
          <span className="hud-brand-text">
            <span className="hud-brand-title">{worldConfig.brand.monogram}</span>
            <span className="hud-brand-coord">{currentMeta.spatialCoord}</span>
          </span>
        </a>

        <nav className="hud-quick-nav" aria-label="Primary Section Navigation">
          {topNavChapters.map((chapter, idx) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`hud-quick-link ${activeChapter === chapter.id ? 'is-active' : ''}`}
              onClick={(e) => handleAnchorClick(e, chapter.id)}
              data-cursor={`0${idx + 1}`}
            >
              <span className="hud-quick-link-num">0{idx + 1}</span>
              <span>{chapter.navLabel}</span>
            </a>
          ))}
        </nav>

        <div className="hud-actions">
          <div className="hud-live-clock" aria-label="Local Jaipur time and scroll progress">
            <span style={{ color: 'var(--lime)' }}>●</span>
            <span>JPR {istTime} IST</span>
            <span style={{ color: 'var(--text-dim)' }}>|</span>
            <span>{depthPct}%</span>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="hud-icon-btn is-hire"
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
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span className="hud-sound-label">{soundOn ? 'On' : 'Audio'}</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open Fullscreen Navigation Menu"
            data-cursor="MENU"
          >
            <Menu size={13} />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <nav className="hud-mobile-dock" aria-label="Mobile Section Anchors">
        {topNavChapters.map((chapter) => (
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
          aria-label="Fullscreen Section Navigation"
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              maxWidth: 1180,
              width: '100%',
              margin: '0 auto',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.72rem', letterSpacing: '0.18em' }}>
              <span style={{ color: 'var(--lime)' }}>INDEX // </span>
              <span>{worldConfig.brand.worldName}</span>
            </div>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              data-cursor="CLOSE"
            >
              <X size={14} />
              <span>Close</span>
            </button>
          </div>

          <nav className="index-list" aria-label="Complete Numbered Sections">
            {worldConfig.chapters.map((chapter) => {
              const isCurrent = chapter.id === activeChapter;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  className={`index-row ${isCurrent ? 'is-active' : ''}`}
                  onClick={(e) => handleAnchorClick(e, chapter.id)}
                  data-cursor="JUMP"
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.78rem', color: 'var(--lime)', letterSpacing: '0.16em' }}
                  >
                    /{chapter.number}
                  </span>
                  <span className="index-row-title">{chapter.navLabel}</span>
                  <span className="index-row-sub">{chapter.subtitle}</span>
                </a>
              );
            })}
          </nav>

          <div
            className="font-mono"
            style={{
              maxWidth: 1180,
              width: '100%',
              margin: '0 auto',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              color: 'var(--text-muted)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <span>{worldConfig.brand.heroIntro}</span>
            <span>JPR {istTime} IST // {worldConfig.connect.emailAddress}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
