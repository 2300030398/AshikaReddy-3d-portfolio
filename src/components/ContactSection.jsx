import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function buildGmailComposeUrl({ name, email, subject, message }) {
  const finalSubject = subject?.trim() || `Portfolio Inquiry from ${name || 'Visitor'}`;
  const finalBody = message?.trim()
    ? `Hi Ashika,\n\n${message.trim()}\n\n— ${name?.trim() || 'Visitor'} (${email?.trim() || ''})`
    : `Hi Ashika,\n\nI saw your portfolio and would love to connect!`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(finalBody)}`;
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '', gmailUrl: '' });
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, and message.',
        gmailUrl: '',
      });
      return;
    }

    const gmailUrl = buildGmailComposeUrl(form);
    setIsSending(true);
    setStatus({ type: 'idle', text: '', gmailUrl: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          _subject: form.subject.trim() || `New Portfolio Message from ${form.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true || !data.message)) {
        setStatus({
          type: 'success',
          text: `Message sent directly to Ashika's Gmail (${PROFILE.email})! You can also open Gmail directly if needed.`,
          gmailUrl,
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        // FormSubmit may require one-time email activation or returned a notice
        const needsActivation = /activat|confirm/i.test(data.message || '');
        setStatus({
          type: needsActivation ? 'info' : 'error',
          text: needsActivation
            ? `One-time setup: FormSubmit just sent an activation link to ${PROFILE.email}. Click "Activate Form" in Gmail once to enable direct delivery — or click "Send via Gmail" right now.`
            : data.message || 'Direct send could not complete right now. Please click "Send via Gmail" below to deliver your message instantly.',
          gmailUrl,
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not reach the email relay (check your internet connection). Click "Send via Gmail" below to send directly in your browser.',
        gmailUrl,
      });
    } finally {
      setIsSending(false);
    }
  };

  const socialCards = [
    {
      label: 'LinkedIn',
      handle: 'venkata-ashika-reddy',
      href: PROFILE.links.linkedin,
      icon: Linkedin,
      accent: 'gold',
    },
    {
      label: 'GitHub',
      handle: '@2300030398',
      href: PROFILE.links.github,
      icon: Github,
      accent: 'emerald',
    },
    {
      label: 'LeetCode',
      handle: 'KLU_2300030398',
      href: PROFILE.links.leetcode,
      icon: Code2,
      accent: 'gold',
    },
    {
      label: 'CodeChef',
      handle: 'kle2300030398',
      href: PROFILE.links.codechef,
      icon: Globe,
      accent: 'emerald',
    },
  ];

  const directGmailLink = buildGmailComposeUrl({});

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="reveal-up max-w-2xl mb-14">
          <p className="section-eyebrow mb-3">05 / Connect</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Let&apos;s Build Something <span className="emerald-gold-text">Extraordinary</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/90">
            Open to AI/ML collaborations, Full-Stack internships, hackathon teams, and innovative software roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Info & Social Grid */}
          <div className="lg:col-span-5 space-y-5">
            <div className="reveal-up glass-panel rounded-[2rem] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-navy-950/60 p-4 transition hover:border-gold-400/45 hover:bg-gold-400/8 group">
                <a
                  href={directGmailLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 min-w-0 flex-1"
                  title="Compose email in Gmail"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300 border border-gold-400/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                      Gmail • Click to Compose
                    </p>
                    <p className="text-sm font-semibold text-white truncate group-hover:text-gold-200 transition">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:border-gold-400/50 hover:text-gold-200 transition"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-navy-950/60 p-4 transition hover:border-emerald-400/45 hover:bg-emerald-500/8 group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">Phone</p>
                  <p className="text-sm font-semibold text-white group-hover:text-emerald-200 transition">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-navy-950/60 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-400/12 text-gold-300 border border-gold-400/25">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="reveal-up grid grid-cols-2 gap-3.5">
              {socialCards.map((s) => {
                const Icon = s.icon;
                const isGold = s.accent === 'gold';
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group rounded-2xl p-4 flex flex-col justify-between transition hover:-translate-y-1 ${
                      isGold
                        ? 'glass-panel hover:border-gold-400/50 hover:shadow-gold'
                        : 'glass-panel-emerald hover:border-emerald-400/50 hover:shadow-emerald'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-5 h-5 ${isGold ? 'text-gold-300' : 'text-emerald-300'}`} />
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition" />
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-bold text-white">{s.label}</p>
                      <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">{s.handle}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Working Interactive Contact Form */}
          <div className="reveal-up lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel rounded-[2rem] p-6 sm:p-9 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Delivered directly to <span className="text-gold-200">{PROFILE.email}</span>
                  </p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-gold-200/90 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Priya Sharma"
                    className="w-full rounded-2xl border border-white/12 bg-navy-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-gold-400/70 focus:ring-2 focus:ring-gold-400/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-gold-200/90 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/12 bg-navy-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-gold-400/70 focus:ring-2 focus:ring-gold-400/20"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-gold-200/90 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship / AI Collaboration / Project Discussion"
                  className="w-full rounded-2xl border border-white/12 bg-navy-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-gold-200/90 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or idea you'd like to collaborate on..."
                  className="w-full resize-none rounded-2xl border border-white/12 bg-navy-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-gold-400/70 focus:ring-2 focus:ring-gold-400/20"
                  required
                />
              </div>

              {status.type === 'error' && (
                <div className="rounded-2xl border border-red-400/35 bg-red-500/10 px-4 py-3.5 text-xs text-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>{status.text}</span>
                  {status.gmailUrl && (
                    <a
                      href={status.gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold-400/20 border border-gold-300/50 px-3.5 py-1.5 font-semibold text-gold-200 hover:bg-gold-400/30 transition"
                    >
                      Send via Gmail
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              {status.type === 'info' && (
                <div className="rounded-2xl border border-gold-400/35 bg-gold-400/10 px-4 py-3.5 text-xs text-gold-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>{status.text}</span>
                  {status.gmailUrl && (
                    <a
                      href={status.gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/20 border border-emerald-300/50 px-3.5 py-1.5 font-semibold text-emerald-200 hover:bg-emerald-400/30 transition"
                    >
                      Send via Gmail
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              {status.type === 'success' && (
                <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-3.5 text-xs text-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                    <span>{status.text}</span>
                  </div>
                  {status.gmailUrl && (
                    <a
                      href={status.gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-400/20 border border-emerald-300/50 px-3.5 py-1.5 font-semibold text-emerald-200 hover:bg-emerald-400/30 transition"
                    >
                      Open Gmail
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSending}
                  className="btn-gold shine-sweep inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      Sending...
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <a
                  href={buildGmailComposeUrl(form)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wide"
                >
                  <Mail className="w-4 h-4 text-gold-300" />
                  Open in Gmail
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
