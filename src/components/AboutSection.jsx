import React from 'react';
import { Award, BrainCircuit, Code2, Download, FileText, GraduationCap, LineChart, MapPin, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, INTEREST_PILLARS, PROFILE } from '../data/portfolioData';

const PILLAR_ICONS = {
  'ai-ml': BrainCircuit,
  fullstack: Code2,
  data: LineChart,
  cyber: ShieldCheck,
};

export default function AboutSection({ onOpenResume }) {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="reveal-up mb-14 max-w-2xl">
          <p className="section-eyebrow mb-3">01 / About Me</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Engineering Intelligence With{' '}
            <span className="emerald-gold-text">Purpose &amp; Craft</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Authentic Studio Portrait Card */}
          <div className="reveal-up lg:col-span-5">
            <div className="glass-panel rounded-[2rem] p-5 sm:p-6 relative overflow-hidden group">
              {/* Soft corner glow */}
              <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gold-400/15 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

              <div className="relative overflow-hidden rounded-[1.5rem] border border-gold-400/30 bg-gradient-to-b from-slate-100 to-slate-200 aspect-square shadow-2xl">
                <img
                  src={PROFILE.images.portraitReal}
                  alt="M.V Ashika Reddy — Official Portrait"
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />
                {/* Subtle luxury lower vignette */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="font-display text-lg font-bold text-white leading-tight">{PROFILE.fullName}</p>
                    <p className="text-xs text-gold-200/95 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {PROFILE.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/45 bg-navy-950/80 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                    {PROFILE.cgpa} CGPA
                  </span>
                </div>
              </div>

              {/* Quick identity facts */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-white/10 bg-navy-950/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-gold-300 font-mono text-[10px] uppercase tracking-wider mb-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Education
                  </div>
                  <p className="font-semibold text-white">{PROFILE.university}</p>
                  <p className="text-slate-400 mt-0.5">B.Tech CSE ({PROFILE.gradYears})</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-navy-950/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-[10px] uppercase tracking-wider mb-1">
                    <Award className="w-3.5 h-3.5" />
                    Leadership
                  </div>
                  <p className="font-semibold text-white">Group Captain</p>
                  <p className="text-slate-400 mt-0.5">Cambridge B1 Certified</p>
                </div>
              </div>

              {/* Resume View + Download Bar */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-glass flex-1 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold"
                >
                  <FileText className="w-3.5 h-3.5 text-gold-300" />
                  View Resume
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="btn-gold shine-sweep flex-1 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right: Story, Interest Pillars & Credentials */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="reveal-up glass-panel rounded-[2rem] p-7 sm:p-8">
              <p className="text-base sm:text-lg leading-relaxed text-slate-200/95">
                {PROFILE.summary}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
                From designing AI-powered restaurant management platforms with Random Forest forecasting to building
                asynchronous resume screening engines powered by Gemini API, Celery, and Redis — and contributing as a{' '}
                <span className="text-gold-200 font-medium">Frontend Developer on GigShield AI</span> — I thrive at the
                intersection of clean software engineering, data intelligence, and refined user experience.
              </p>
            </div>

            {/* 4 Core Technical Interest Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INTEREST_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || BrainCircuit;
                const isGold = pillar.accent === 'gold';
                return (
                  <div
                    key={pillar.id}
                    className={`reveal-up rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${
                      isGold
                        ? 'glass-panel hover:border-gold-400/45 hover:shadow-gold'
                        : 'glass-panel-emerald hover:border-emerald-400/50 hover:shadow-emerald'
                    }`}
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl mb-4 border ${
                        isGold
                          ? 'bg-gold-400/12 border-gold-400/35 text-gold-300'
                          : 'bg-emerald-500/12 border-emerald-400/35 text-emerald-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                      {pillar.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono tracking-wide border ${
                            isGold
                              ? 'border-gold-400/25 bg-gold-400/10 text-gold-200'
                              : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Credentials Strip */}
            <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-950/60 px-4 py-3.5 backdrop-blur-md hover:border-gold-400/30 transition"
                >
                  <Award className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">{item.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
