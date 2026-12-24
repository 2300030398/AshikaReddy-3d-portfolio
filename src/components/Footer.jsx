import React from 'react';
import { ArrowUp, Download, FileText, Play } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ onReplayIntro, onOpenResume }) {
  return (
    <footer className="relative z-10 border-t border-gold-400/15 bg-navy-950/75 backdrop-blur-xl px-5 sm:px-8 lg:px-12 py-10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold tracking-wider gold-gradient-text">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            AI &amp; Machine Learning Enthusiast • Full-Stack Developer • {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-2 text-xs font-medium text-gold-200 transition hover:bg-gold-400/20"
          >
            <FileText className="w-3.5 h-3.5" />
            View Resume
          </button>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/45 hover:text-emerald-200"
          >
            <Download className="w-3.5 h-3.5" />
            Download CV
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <Play className="w-3 h-3 fill-current" />
            Replay Intro
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-2 text-xs font-medium text-gold-200 transition hover:bg-gold-400/20"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to Top
          </button>
        </div>

        <p className="text-[11px] font-mono text-slate-500">
          © {new Date().getFullYear()} {PROFILE.shortName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
