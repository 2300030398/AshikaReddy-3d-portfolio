import React from 'react';
import { Award, BookOpen, Briefcase, Code2, Sparkles } from 'lucide-react';
import { JOURNEY_TIMELINE } from '../data/portfolioData';

function getIcon(badge) {
  if (/education/i.test(badge)) return BookOpen;
  if (/hackathon/i.test(badge)) return Sparkles;
  if (/build/i.test(badge)) return Code2;
  if (/leadership/i.test(badge)) return Award;
  return Briefcase;
}

export default function JourneySection() {
  return (
    <section id="journey" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="reveal-up text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow mb-3">04 / Experience &amp; Education</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Learning <span className="gold-gradient-text">Journey</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/90">
            Academic excellence, structured AI &amp; DSA training, competitive hackathons, leadership, and real-world
            product development.
          </p>
        </div>

        {/* Glowing vertical timeline */}
        <div className="relative timeline-wrapper">
          {/* Base rail */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 bg-white/10 rounded-full" />
          {/* GSAP-animated glowing spine */}
          <div className="timeline-spine absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-gold-300 via-emerald-400 to-gold-500 shadow-[0_0_18px_rgba(212,175,55,0.65)]" />

          <div className="space-y-10 md:space-y-12">
            {JOURNEY_TIMELINE.map((item, idx) => {
              const Icon = getIcon(item.badge);
              const isGold = item.accent === 'gold';
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="reveal-up relative grid grid-cols-1 md:grid-cols-2 items-center gap-6"
                >
                  {/* Glowing center node marker */}
                  <div
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-obsidian z-10 ${
                      isGold
                        ? 'border-gold-300 text-gold-300 shadow-[0_0_24px_rgba(212,175,55,0.65)]'
                        : 'border-emerald-400 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.6)]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Card placed left or right on desktop */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-12 md:text-right'
                        : 'md:col-start-2 md:pl-12 md:text-left'
                    }`}
                  >
                    <div
                      className={`rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${
                        isGold
                          ? 'glass-panel hover:border-gold-400/50 hover:shadow-gold'
                          : 'glass-panel-emerald hover:border-emerald-400/55 hover:shadow-emerald'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 mb-3 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span
                          className={`rounded-full px-3 py-0.5 text-[10px] font-mono uppercase tracking-wider border ${
                            isGold
                              ? 'border-gold-400/35 bg-gold-400/12 text-gold-200'
                              : 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-400">{item.period}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-semibold tracking-wide ${
                          isGold ? 'text-gold-300' : 'text-emerald-300'
                        }`}
                      >
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
