import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import type { ChapterId } from '../../types/world';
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
  const [istTime, setIstTime] = useState<string>(() => formatJaipurTime());

  const currentMeta =
    worldConfig.chapters.find((c) => c.id === activeChapter) ?? worldConfig.chapters[0];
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

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: ChapterId
  ) => {
    e.preventDefault();
    setMenuOpen(false);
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
              <circle cx="12" cy="12" r="9" stroke="#22D3EE" strokeWidth="1.5" />
              <polygon points="12,5 18,12 12,19 6,12" fill="#8B5CF6" fillOpacity="0.9" />
            </svg>
          </span>
          <span className="hud-brand-text">
            <span className="hud-brand-title">{worldConfig.brand.monogram}</span>
            <span className="hud-brand-coord">{currentMeta.spatialCoord}</span>
          </span>
        </a>

        <nav className="hud-quick-nav" aria-label="Primary Section Navigation">
          {worldConfig.chapters.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`hud-quick-link ${activeChapter === chapter.id ? 'is-active' : ''}`}
              onClick={(e) => handleAnchorClick(e, chapter.id)}
              data-cursor={chapter.number}
            >
              <span className="hud-quick-link-num">{chapter.number}</span>
              <span>{chapter.navLabel}</span>
            </a>
          ))}
        </nav>

        <div className="hud-actions">
          <div className="hud-live-clock" aria-label="Local Jaipur time and scroll progress">
            <span style={{ color: 'var(--cyan)' }}>●</span>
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
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="hud-drawer"
            aria-label={menuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            data-cursor="MENU"
          >
            {menuOpen ? <X size={14} /> : <Menu size={14} />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <aside className="spatial-rail" aria-label="Scene scroll progress">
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
          id="hud-drawer"
          className="index-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Navigation Index"
        >
          <div className="index-overlay-top">
            <div className="font-mono" style={{ fontSize: '0.72rem', letterSpacing: '0.16em' }}>
              <span style={{ color: 'var(--cyan)' }}>NAVIGATION // </span>
              <span style={{ color: 'var(--white)' }}>{worldConfig.brand.fullName}</span>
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
                    style={{ fontSize: '0.78rem', color: 'var(--cyan)', letterSpacing: '0.16em' }}
                  >
                    /{chapter.number}
                  </span>
                  <span className="index-row-title">{chapter.navLabel}</span>
                  <span className="index-row-sub">{chapter.subtitle}</span>
                </a>
              );
            })}
          </nav>

          <div className="index-overlay-footer">
            <span>{worldConfig.brand.motto}</span>
            <span>JPR {istTime} IST // {worldConfig.connect.emailAddress}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
