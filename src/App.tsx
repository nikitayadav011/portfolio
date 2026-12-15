import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { worldConfig } from './data/worldConfig';
import type { ChapterId } from './types/world';
import { UniverseCanvas } from './components/three/UniverseCanvas';
import { CustomCursor } from './components/hud/CustomCursor';
import { SpatialHud } from './components/hud/SpatialHud';
import { EntranceCurtain } from './components/hud/EntranceCurtain';
import { EnterChapter } from './components/chapters/EnterChapter';
import { AboutChapter } from './components/chapters/AboutChapter';
import { JourneyChapter } from './components/chapters/JourneyChapter';
import { SkillsChapter } from './components/chapters/SkillsChapter';
import { ProjectsChapter } from './components/chapters/ProjectsChapter';
import { BeyondChapter } from './components/chapters/BeyondChapter';
import { VisionChapter } from './components/chapters/VisionChapter';
import { ConnectChapter } from './components/chapters/ConnectChapter';
import { ambientSound } from './utils/ambientSound';
import './components/chapters/chapters.css';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(
    worldConfig.skills[0].id
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollProgressRef = useRef(0);
  const enterImpulseRef = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setScrollProgress(self.progress);
        },
      });

      const isDesktop = window.innerWidth >= 900;

      const sections = gsap.utils.toArray<HTMLElement>('[data-chapter]');
      sections.forEach((section) => {
        const chapterId = section.dataset.chapter as ChapterId | undefined;
        if (!chapterId) return;

        ScrollTrigger.create({
          trigger: section,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveChapter(chapterId),
          onEnterBack: () => setActiveChapter(chapterId),
        });

        if (!reducedMotion) {
          const items = section.querySelectorAll('.reveal-item');
          if (items.length > 0) {
            gsap.fromTo(
              items,
              { y: 26, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.07,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 82%',
                  once: true,
                },
              }
            );
          }

          // Timeline connecting spine growth
          const spine = section.querySelector('.timeline-spine-bar');
          if (spine) {
            gsap.fromTo(
              spine,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 75%',
                  end: 'center center',
                  scrub: 0.8,
                },
              }
            );
          }

          // Masked reveal on editorial secondary portrait
          const aboutPortrait = section.querySelector('.about-portrait-reveal');
          const aboutImg = aboutPortrait?.querySelector('img');
          if (aboutPortrait && aboutImg) {
            gsap.fromTo(
              aboutPortrait,
              { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.2 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 1.05,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 76%',
                  once: true,
                },
              }
            );
            gsap.fromTo(
              aboutImg,
              { scale: 1.06 },
              {
                scale: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 76%',
                  once: true,
                },
              }
            );
          }

          // Kinetic manifesto scrub
          const manifestoWords = section.querySelectorAll<HTMLElement>('[data-manifesto-dir]');
          manifestoWords.forEach((wordEl) => {
            const dir = Number(wordEl.dataset.manifestoDir || 1);
            if (isDesktop) {
              gsap.fromTo(
                wordEl,
                { x: dir * -36 },
                {
                  x: dir * 36,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                  },
                }
              );
            }
          });

          // Scrubbed parallax depth on focal visual stages
          if (isDesktop) {
            const parallaxEls = section.querySelectorAll('.parallax-stage');
            parallaxEls.forEach((el) => {
              gsap.fromTo(
                el,
                { y: 24 },
                {
                  y: -24,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.1,
                  },
                }
              );
            });
          }
        }
      });

      const initialHash = window.location.hash.replace('#', '') as ChapterId;
      if (initialHash && worldConfig.chapters.some((c) => c.id === initialHash)) {
        const el = document.getElementById(initialHash);
        if (el) {
          window.setTimeout(() => {
            const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY);
            window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
          }, 120);
        }
      }
    }, mainRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const navigateToChapter = useCallback(
    (id: ChapterId) => {
      const target = document.getElementById(id);
      if (!target) return;

      window.history.replaceState(null, '', `#${id}`);

      const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY);

      if (reducedMotion) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
      }

      gsap.killTweensOf(window);
      gsap.to(window, {
        duration: 0.95,
        scrollTo: { y: targetY, autoKill: false },
        ease: 'power3.inOut',
      });
    },
    [reducedMotion]
  );

  const handleEnterWorld = useCallback(() => {
    enterImpulseRef.current = 1.0;
    ambientSound.playChime(528);
    navigateToChapter('about');
  }, [navigateToChapter]);

  const handleHireMe = useCallback(() => {
    ambientSound.playChime(594);
    navigateToChapter('contact');
  }, [navigateToChapter]);

  const handleBackToTop = useCallback(() => {
    ambientSound.playChime(660);
    navigateToChapter('home');
  }, [navigateToChapter]);

  return (
    <>
      <EntranceCurtain reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />

      <UniverseCanvas
        scrollProgressRef={scrollProgressRef}
        activeSkillId={activeSkillId}
        enterImpulseRef={enterImpulseRef}
        reducedMotion={reducedMotion}
      />

      <div className="hud-grid-overlay" aria-hidden="true" />
      <div className="cinematic-vignette" aria-hidden="true" />

      <SpatialHud
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
        onNavigateChapter={navigateToChapter}
      />

      <main ref={mainRef}>
        <EnterChapter
          onEnterWorld={handleEnterWorld}
          onHireMe={handleHireMe}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
        <AboutChapter />
        <JourneyChapter />
        <SkillsChapter activeSkillId={activeSkillId} onSelectSkill={setActiveSkillId} />
        <ProjectsChapter />
        <BeyondChapter />
        <VisionChapter />
        <ConnectChapter onBackToTop={handleBackToTop} onNavigateChapter={navigateToChapter} />
      </main>
    </>
  );
}

export default App;
