import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicCanvas from './components/CinematicCanvas';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Shared high-frequency refs read inside Three.js useFrame without causing React re-renders
  const introProgress = useRef(0);
  const scrollProgress = useRef(0);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroDone(true);
    gsap.to(introProgress, {
      current: 1,
      duration: 1.15,
      ease: 'power3.out',
    });
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    introProgress.current = 0;
    scrollProgress.current = 0;
    setIntroDone(false);
    setShowIntro(true);
  }, []);

  // Lock page scroll during cinematic intro
  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  // Global scroll progress tracker for Three.js camera & lighting
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress.current = Math.min(Math.max(window.scrollY / max, 0), 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP ScrollTrigger reveals & glowing timeline spine
  useEffect(() => {
    if (!introDone) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const spine = document.querySelector('.timeline-spine');
      const wrapper = document.querySelector('.timeline-wrapper');
      if (spine && wrapper) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 76%',
              end: 'bottom 68%',
              scrub: 0.5,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [introDone]);

  return (
    <div className="relative min-h-screen bg-obsidian text-slate-100">
      {/* Fixed live Three.js / React Three Fiber volumetric cinematic world */}
      <CinematicCanvas introProgress={introProgress} scrollProgress={scrollProgress} />

      {/* Cinematic Opening Walk-In Scene */}
      <IntroOverlay
        isVisible={showIntro}
        onComplete={handleIntroComplete}
        introProgress={introProgress}
      />

      {/* Main Portfolio Interface */}
      <Navbar onReplayIntro={handleReplayIntro} onOpenResume={() => setResumeOpen(true)} />
      <main>
        <HeroSection introDone={introDone} onOpenResume={() => setResumeOpen(true)} />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>
      <Footer onReplayIntro={handleReplayIntro} onOpenResume={() => setResumeOpen(true)} />

      {/* Interactive Resume Viewer & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
