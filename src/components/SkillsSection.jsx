import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { EXTRA_STACK, SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter Controls */}
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3">02 / Technical Arsenal</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Skills &amp; <span className="gold-gradient-text">Core Stack</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/90">
              A balanced foundation spanning full-stack web engineering, relational databases, data science, and
              Generative AI workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${
                    active
                      ? 'bg-gradient-to-r from-gold-400 to-gold-300 text-obsidian font-bold shadow-gold'
                      : 'border border-white/10 bg-navy-950/65 text-slate-300 hover:border-gold-400/40 hover:text-gold-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((skill, idx) => {
            const isGold = skill.color === 'gold';
            const radius = 22;
            const circumference = 2 * Math.PI * radius;
            const dashOffset = circumference - (skill.level / 100) * circumference;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.28) }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-3xl p-5 transition ${
                  isGold
                    ? 'glass-panel hover:border-gold-400/50 hover:shadow-gold'
                    : 'glass-panel-emerald hover:border-emerald-400/55 hover:shadow-emerald'
                }`}
              >
                {/* Hover ambient glow */}
                <div
                  className={`pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full blur-2xl opacity-0 transition duration-500 group-hover:opacity-100 ${
                    isGold ? 'bg-gold-400/20' : 'bg-emerald-400/20'
                  }`}
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                        isGold ? 'text-gold-300/85' : 'text-emerald-300/85'
                      }`}
                    >
                      {skill.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white group-hover:text-gold-200 transition">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Animated radial mastery ring */}
                  <div className="relative h-14 w-14 shrink-0">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 56 56">
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="4"
                      />
                      <motion.circle
                        cx="28"
                        cy="28"
                        r={radius}
                        fill="none"
                        stroke={isGold ? '#e8c973' : '#34d399'}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: dashOffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.15, ease: 'easeOut' }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold text-white">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                <p className="relative mt-3 text-xs leading-relaxed text-slate-400">{skill.note}</p>

                {/* Subtle progress bar */}
                <div className="relative mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.level / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className={`h-full origin-left rounded-full ${
                      isGold
                        ? 'bg-gradient-to-r from-gold-500 to-gold-200'
                        : 'bg-gradient-to-r from-emerald-600 to-emerald-300'
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Supporting Ecosystem Strip */}
        <div className="reveal-up mt-10 glass-panel rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-gold-300 mb-4">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>Additional Libraries, Tools &amp; Foundations</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXTRA_STACK.map((item, idx) => (
              <span
                key={item}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border backdrop-blur-md transition hover:-translate-y-0.5 ${
                  idx % 2 === 0
                    ? 'border-gold-400/22 bg-gold-400/8 text-gold-200 hover:border-gold-300/60'
                    : 'border-emerald-400/22 bg-emerald-500/8 text-emerald-200 hover:border-emerald-300/60'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
