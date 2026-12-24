import React, { useEffect, useState } from 'react';
import { FileText, Menu, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onReplayIntro, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 pointer-events-auto ${
          scrolled
            ? 'glass-panel border-gold-400/25 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
            : 'bg-navy-950/35 backdrop-blur-md border border-white/10'
        }`}
      >
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 bg-gradient-to-br from-gold-400/25 to-emerald-500/15 font-display text-sm font-bold text-gold-200 shadow-gold transition group-hover:scale-105">
            AR
          </span>
          <div className="hidden sm:block leading-tight">
            <p className="font-display text-sm font-semibold tracking-wider text-white">Ashika Reddy</p>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-emerald-300/90">AI • Full-Stack</p>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition ${
                active === item.id ? 'text-gold-200' : 'text-slate-300/85 hover:text-white'
              }`}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full border border-gold-400/40 bg-gold-400/12"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Resume, Replay Intro & Mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/12 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-gold-200 transition hover:bg-gold-400/22 hover:border-gold-300"
            title="View or download resume"
          >
            <FileText className="w-3 h-3" />
            Resume
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase text-emerald-300 transition hover:bg-emerald-500/20 hover:border-emerald-300"
            title="Replay cinematic entrance"
          >
            <Play className="w-3 h-3 fill-current" />
            Intro
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 bg-navy-900/70 text-gold-200"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="md:hidden pointer-events-auto mx-auto mt-3 max-w-sm rounded-3xl glass-panel p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition ${
                    active === item.id
                      ? 'bg-gold-400/15 text-gold-200 border border-gold-400/30'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl border border-gold-400/40 bg-gold-400/12 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-200"
              >
                <FileText className="w-3.5 h-3.5" />
                View / Download Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="mt-1.5 inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-300"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Replay Opening Scene
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
