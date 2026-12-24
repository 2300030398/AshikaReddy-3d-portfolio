import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, Download, FileText, Mail, Sparkles } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolioData';

export default function HeroSection({ introDone, onOpenResume }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center pt-28 pb-16 px-5 sm:px-8 lg:px-12 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Cinematic Hero Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-left"
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-navy-950/70 px-4 py-1.5 backdrop-blur-md mb-6 shadow-gold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-200/95">
              KL University • CSE • 9.77 CGPA
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.2rem] font-bold leading-[1.08] tracking-tight text-white">
            Hi, I&apos;m{' '}
            <span className="gold-gradient-text animate-shimmer block sm:inline">
              {PROFILE.shortName}
            </span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-xl font-semibold tracking-wide text-emerald-300">
            <Sparkles className="w-4 h-4 text-gold-300 shrink-0" />
            <span>{PROFILE.headline}</span>
          </p>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/95 italic border-l-2 border-gold-400/60 pl-5">
            {PROFILE.quote}
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-gold shine-sweep inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm tracking-wide"
            >
              View My Projects
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="btn-glass inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              <Compass className="w-4 h-4 text-gold-300" />
              Explore My Portfolio
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-emerald inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </button>
          </div>

          {/* Quick Resume Actions */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/65 px-4 py-2 font-medium text-slate-200 backdrop-blur-md transition hover:border-gold-400/55 hover:text-gold-200"
            >
              <FileText className="w-3.5 h-3.5 text-gold-300" />
              View Resume
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/65 px-4 py-2 font-medium text-slate-200 backdrop-blur-md transition hover:border-emerald-400/55 hover:text-emerald-200"
            >
              <Download className="w-3.5 h-3.5 text-emerald-300" />
              Download CV (PDF)
            </a>
          </div>

          {/* Cinematic stats strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-2xl">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ delay: 0.18 + idx * 0.08, duration: 0.7 }}
                className="rounded-2xl border border-white/10 bg-navy-950/60 backdrop-blur-md px-4 py-3.5 hover:border-gold-400/40 transition"
              >
                <p
                  className={`font-display text-lg font-bold ${
                    stat.accent === 'gold' ? 'text-gold-300' : 'text-emerald-300'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Mobile/Tablet real character frame; Desktop shows the live 3D Canvas figure cleanly behind! */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end lg:min-h-[540px] relative">
          {/* On smaller screens show the crisp integrated real photo so Ashika is always prominent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.95, delay: 0.15 }}
            className="lg:hidden relative w-full max-w-[340px] mx-auto presence-breathe"
          >
            <div className="absolute inset-8 rounded-full bg-gold-400/15 blur-3xl" />
            <img
              src="/images/ashika-stage-hero.png"
              alt="M.V Ashika Reddy"
              className="relative w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
            />
          </motion.div>

          {/* Subtle floating identity HUD pill tucked cleanly far bottom-right so heels stay unobstructed */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="hidden xl:flex flex-col gap-1.5 glass-panel rounded-2xl px-4 py-3 max-w-[230px] translate-x-6 translate-y-6"
          >
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-gold-300">
              <span>Live 3D Stage</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="text-[11px] leading-relaxed text-slate-300">
              Move cursor to shift lighting &amp; parallax.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9 }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-[0.28em] text-gold-200/75 hover:text-gold-200 transition"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-gold-400/80 to-transparent animate-pulse" />
      </motion.button>
    </section>
  );
}
