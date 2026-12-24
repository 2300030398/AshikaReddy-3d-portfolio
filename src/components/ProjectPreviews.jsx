import React from 'react';
import { motion } from 'framer-motion';
import { Bot, CheckCircle2, CloudRain, ShieldCheck, Sparkles, TrendingUp, UtensilsCrossed } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. VIYYALAVARI VINDHU — Animated Restaurant AI Dashboard Preview           */
/* -------------------------------------------------------------------------- */
function RestaurantPreview() {
  const path = 'M 10 82 Q 45 72, 72 58 T 134 40 T 196 28 T 255 18';
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#070d1f] via-[#050a18] to-[#0a1426] p-4 border border-gold-400/20">
      {/* Subtle scanline glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-gold-400/10 to-transparent scan-beam" />

      {/* Top mini navbar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gold-400/20 text-gold-300">
            <UtensilsCrossed className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="font-display text-[11px] font-bold tracking-wider text-gold-200">VIYYALAVARI VINDHU</p>
            <p className="text-[9px] font-mono text-slate-400">Manager Analytics • Django + ML</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 text-[9px] font-mono text-emerald-300">
          UPI Verified
        </span>
      </div>

      {/* Metrics row */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { k: 'Forecast', v: '+24.8%', c: 'text-emerald-300' },
          { k: 'Orders', v: '184 Active', c: 'text-gold-200' },
          { k: 'Loyalty', v: '92% Repeat', c: 'text-white' },
        ].map((m) => (
          <div key={m.k} className="rounded-xl bg-white/[0.04] border border-white/10 px-2.5 py-2">
            <p className="text-[9px] uppercase tracking-wider text-slate-400">{m.k}</p>
            <p className={`text-[11px] font-bold mt-0.5 ${m.c}`}>{m.v}</p>
          </div>
        ))}
      </div>

      {/* Sales forecast curve */}
      <div className="mt-3 rounded-xl bg-navy-950/80 border border-gold-400/15 p-3">
        <div className="flex items-center justify-between text-[9px] font-mono text-slate-300 mb-1.5">
          <span className="flex items-center gap-1 text-gold-300">
            <TrendingUp className="w-3 h-3" />
            Random Forest Sales Forecast
          </span>
          <span className="text-emerald-300">Live Model</span>
        </div>
        <svg viewBox="0 0 265 92" className="w-full h-16 overflow-visible">
          <defs>
            <linearGradient id="vvFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L 255 92 L 10 92 Z`} fill="url(#vvFill)" />
          <motion.path
            d={path}
            fill="none"
            stroke="#e8c973"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <circle cx="196" cy="28" r="3.5" fill="#34d399" />
          <circle cx="255" cy="18" r="4" fill="#e8c973" />
        </svg>
      </div>

      {/* Gemini Smart Assistant bubble */}
      <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2">
        <Bot className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
        <p className="text-[10px] text-emerald-100 truncate">
          Gemini AI: Peak dinner demand forecasted at 8:15 PM — prep +18% signature thali.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. RecruitAI — Animated Resume Screening Dashboard Preview                 */
/* -------------------------------------------------------------------------- */
function RecruitPreview() {
  const candidates = [
    { name: 'Candidate #A12', role: 'Python / Django', score: 96, color: 'bg-emerald-400' },
    { name: 'Candidate #B07', role: 'ML & PostgreSQL', score: 91, color: 'bg-gold-300' },
    { name: 'Candidate #C19', role: 'Backend APIs', score: 84, color: 'bg-emerald-300/80' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#061816] via-[#050d18] to-[#081224] p-4 border border-emerald-400/25">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-emerald-400/10 to-transparent scan-beam" />

      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="font-display text-[11px] font-bold tracking-wider text-white">RecruitAI</p>
            <p className="text-[9px] font-mono text-emerald-300/80">Celery + Redis Async Pipeline</p>
          </div>
        </div>
        <span className="rounded-full bg-gold-400/15 border border-gold-400/35 px-2 py-0.5 text-[9px] font-mono text-gold-200">
          Gemini API
        </span>
      </div>

      {/* Candidate leaderboard */}
      <div className="mt-3 space-y-2">
        {candidates.map((c, i) => (
          <div
            key={c.name}
            className="rounded-xl border border-white/10 bg-navy-950/70 px-3 py-2 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-white truncate">{c.name}</p>
              <p className="text-[9px] font-mono text-slate-400">{c.role}</p>
            </div>
            <div className="flex items-center gap-2.5 w-28">
              <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: c.score / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.12 }}
                  className={`h-full origin-left rounded-full ${c.color}`}
                />
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-300 w-7 text-right">{c.score}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Extracted skill chips & email automation status */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {['PDF Parser', 'Skill Extraction', 'Auto-Email', 'RBAC'].map((chip) => (
          <span
            key={chip}
            className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-mono text-emerald-200"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-xl border border-gold-400/20 bg-gold-400/8 px-3 py-1.5 text-[9px] font-mono text-gold-200">
        <span>Personalized Invite Drafted</span>
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. GigShield AI — Delivery Worker Risk & Income Protection UI Preview      */
/* -------------------------------------------------------------------------- */
function GigShieldPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#081226] via-[#06111c] to-[#081f1b] p-4 border border-gold-400/25">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-gold-400/10 to-transparent scan-beam" />

      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gold-400/20 text-gold-300">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="font-display text-[11px] font-bold tracking-wider text-white">GigShield AI</p>
            <p className="text-[9px] font-mono text-gold-300/90">Frontend UI • Delivery Protection</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 text-[9px] font-mono text-emerald-300">
          Shield Active
        </span>
      </div>

      {/* Live risk monitor radar card */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-navy-950/80 p-2.5 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-gold-200">
            <CloudRain className="w-3.5 h-3.5 text-emerald-300" />
            <span>Zone Risk Monitor</span>
          </div>
          <div className="my-2 flex items-center justify-center relative h-12">
            <span className="absolute h-10 w-10 rounded-full border border-emerald-400/30 animate-ping" />
            <span className="absolute h-10 w-10 rounded-full border border-emerald-400/50" />
            <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          </div>
          <p className="text-[9px] text-slate-300 text-center">Heavy Rain Trigger Armed</p>
        </div>

        <div className="rounded-xl border border-gold-400/20 bg-navy-950/80 p-2.5 flex flex-col justify-between">
          <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Income Shield</p>
          <div>
            <p className="font-display text-base font-bold text-gold-200">Protected</p>
            <p className="text-[9px] text-emerald-300 mt-0.5">Auto-claim ready</p>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mt-2">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 0.88 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1 }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-gold-400 to-emerald-400"
            />
          </div>
        </div>
      </div>

      {/* Automated claim steps */}
      <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
        <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mb-2">Automated Claim Flow</p>
        <div className="flex items-center justify-between text-[9px] font-mono">
          {['Risk Detected', 'Verified', 'Approved', 'Payout'].map((step, idx) => (
            <div key={step} className="flex items-center gap-1">
              <span
                className={`h-2 w-2 rounded-full ${
                  idx < 3 ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-gold-300 animate-pulse'
                }`}
              />
              <span className="text-slate-200">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ type }) {
  if (type === 'restaurant') return <RestaurantPreview />;
  if (type === 'recruit') return <RecruitPreview />;
  return <GigShieldPreview />;
}
