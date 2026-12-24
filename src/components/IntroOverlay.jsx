import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { INTRO_CHAPTERS, INTRO_VIDEO_URL, PROFILE } from '../data/portfolioData';

const INTRO_DURATION_MS = 20000; // 20-second cinematic intro

/**
 * 20-Second Flicker-Free Cinematic Intro
 * - Drives all 60fps movement directly via GPU refs (NO 60fps React re-renders = ZERO blinking!)
 * - Automatically plays a REAL walking video if placed at /public/videos/ashika-intro.mp4
 * - Otherwise smoothly glides Ashika's real photograph forward along the illuminated runway
 *   with natural deceleration, sweeping spotlight, and synchronized Nellore + technical summary chapters.
 */
export default function IntroOverlay({ isVisible, onComplete, introProgress }) {
  const [displaySec, setDisplaySec] = useState(0); // Updates only ~1x/sec for timer & chapters
  const [paused, setPaused] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [hasCustomVideo, setHasCustomVideo] = useState(false);

  // Direct DOM refs for silky-smooth, zero-flicker 60fps transforms
  const elapsedRef = useRef(0);
  const figureRef = useRef(null);
  const videoRef = useRef(null);
  const spotlightRef = useRef(null);
  const progressBarRef = useRef(null);
  const lastSecondRef = useRef(-1);

  // Safely detect optional REAL walking video (/public/videos/ashika-intro.mp4)
  useEffect(() => {
    let active = true;
    fetch(INTRO_VIDEO_URL, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (active && res.ok && type.startsWith('video/')) {
          setHasCustomVideo(true);
        }
      })
      .catch(() => {
        // Stay on photorealistic runway choreography
      });
    return () => {
      active = false;
    };
  }, []);

  // Attempt unmuted playback; gracefully fall back to muted if browser blocks autoplay with sound
  useEffect(() => {
    if (!hasCustomVideo || !isVisible || !videoRef.current) return;
    const vid = videoRef.current;
    vid.muted = false;
    vid.play().catch(() => {
      setVideoMuted(true);
      vid.muted = true;
      vid.play().catch(() => {});
    });
  }, [hasCustomVideo, isVisible]);

  // Reset timeline cleanly whenever intro opens/replays
  useEffect(() => {
    if (isVisible) {
      elapsedRef.current = 0;
      lastSecondRef.current = -1;
      setDisplaySec(0);
      setPaused(false);
    }
  }, [isVisible]);

  // Pure ref-based 60fps animation loop — zero React re-render flicker!
  useEffect(() => {
    if (!isVisible || paused) return;

    let rafId;
    let lastNow = performance.now();

    const applyVisuals = (ms) => {
      const sec = ms / 1000;
      const p = Math.min(ms / INTRO_DURATION_MS, 1);
      introProgress.current = p * 0.9;

      // Smooth progress bar width without React re-render
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }

      // Smooth overhead spotlight drift
      if (spotlightRef.current) {
        const driftX = Math.sin(p * Math.PI * 2) * 34;
        const driftDeg = Math.sin(p * Math.PI * 2) * 3.5;
        spotlightRef.current.style.transform = `translate3d(calc(-50% + ${driftX}px), 0, 0) rotate(${driftDeg}deg)`;
      }

      // Smooth, natural, ZERO-blink forward runway approach
      if (figureRef.current) {
        const easeOut = 1 - Math.pow(1 - Math.min(p * 1.04, 1), 2.2);
        const scale = 0.56 + 0.44 * easeOut;
        const fadeMotion = sec < 17.8 ? 1 : Math.max(0, (20 - sec) / 2.2);

        // Gentle organic vertical breathing + very subtle unhurried cadence (never jerky or blinking)
        const stride = Math.sin(sec * Math.PI * 1.1) * 5.5 * fadeMotion;
        const swayX = Math.sin(sec * Math.PI * 0.55) * 4.0 * fadeMotion;
        const gentleLift = (1 - easeOut) * 14;

        figureRef.current.style.transform = `translate3d(${swayX.toFixed(2)}px, ${(gentleLift + stride).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
    };

    // Apply initial frame immediately
    applyVisuals(elapsedRef.current);

    const tick = (now) => {
      const dt = Math.min(now - lastNow, 80);
      lastNow = now;
      elapsedRef.current = Math.min(elapsedRef.current + dt, INTRO_DURATION_MS);

      applyVisuals(elapsedRef.current);

      // Update React state ONLY once per whole second (eliminates 60fps blink/flicker!)
      const wholeSec = Math.floor(elapsedRef.current / 1000);
      if (wholeSec !== lastSecondRef.current) {
        lastSecondRef.current = wholeSec;
        setDisplaySec(wholeSec);
      }

      if (elapsedRef.current < INTRO_DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, paused, introProgress, onComplete]);

  const jumpToChapter = (sec) => {
    elapsedRef.current = sec * 1000;
    lastSecondRef.current = sec;
    setDisplaySec(sec);
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${sec / 20})`;
    }
  };

  const remainingSec = Math.max(0, 20 - displaySec);
  const chapterIdx = Math.min(INTRO_CHAPTERS.length - 1, Math.floor(Math.min(displaySec, 19) / 5));
  const activeChapter = INTRO_CHAPTERS[chapterIdx];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-obsidian pt-5 pb-6 px-4 sm:px-8"
        >
          {/* Optional REAL full-motion talking/walking video (/public/videos/ashika-intro.mp4) */}
          {hasCustomVideo && (
            <video
              ref={videoRef}
              src={INTRO_VIDEO_URL}
              autoPlay
              muted={videoMuted}
              loop
              playsInline
              onPlay={() => {
                // If browser blocks unmuted autoplay, gracefully fall back to muted
              }}
              onError={() => setHasCustomVideo(false)}
              className="absolute inset-0 h-full w-full object-cover opacity-90"
            />
          )}

          {/* Ambient dark navy stage glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 46% 64% at 50% 42%, rgba(212,175,55,0.16) 0%, rgba(16,185,129,0.07) 45%, #03060f 80%)',
            }}
          />

          {/* Forward-scrolling perspective runway grid */}
          {!hasCustomVideo && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] overflow-hidden"
              style={{ perspective: '420px' }}
            >
              <div
                className="absolute inset-x-[-22%] bottom-[-36%] h-[185%] origin-bottom"
                style={{
                  transform: 'rotateX(68deg)',
                  backgroundImage:
                    'linear-gradient(to right, rgba(212,175,55,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)',
                  backgroundSize: '84px 72px',
                  animation: paused ? 'none' : 'runwayAdvance 1.5s linear infinite',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, #03060f 0%, rgba(3,6,15,0.22) 45%, rgba(3,6,15,0.92) 100%)',
                }}
              />
            </div>
          )}

          {/* Overhead golden spotlight cone (ref-animated, zero flicker) */}
          <div
            ref={spotlightRef}
            className="pointer-events-none absolute top-[-10%] left-1/2 h-[116%] w-[72vw] max-w-[820px]"
            style={{
              transform: 'translate3d(-50%, 0, 0)',
              background:
                'conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(245,225,164,0.15) 15deg, rgba(212,175,55,0.07) 24deg, transparent 38deg)',
              filter: 'blur(20px)',
              willChange: 'transform',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-30 flex w-full max-w-7xl items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-navy-950/80 px-4 py-1.5 backdrop-blur-md text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.24em] text-gold-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Cinematic Intro</span>
              <span className="text-emerald-300 tabular-nums">• 00:{String(remainingSec).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              {hasCustomVideo && (
                <button
                  type="button"
                  onClick={() => {
                    setVideoMuted((m) => {
                      const next = !m;
                      if (videoRef.current) videoRef.current.muted = next;
                      return next;
                    });
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/35 bg-navy-950/80 text-gold-200 backdrop-blur-md transition hover:bg-gold-400/15"
                  title={videoMuted ? 'Unmute voice' : 'Mute voice'}
                  aria-label={videoMuted ? 'Unmute voice' : 'Mute voice'}
                >
                  {videoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setPaused((p) => {
                    const next = !p;
                    if (videoRef.current) {
                      if (next) videoRef.current.pause();
                      else videoRef.current.play().catch(() => {});
                    }
                    return next;
                  });
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/35 bg-navy-950/80 text-emerald-300 backdrop-blur-md transition hover:bg-emerald-500/15"
                title={paused ? 'Resume intro' : 'Pause intro'}
                aria-label={paused ? 'Resume intro' : 'Pause intro'}
              >
                {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  introProgress.current = 1;
                  onComplete();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-navy-950/80 px-4 py-2 text-xs font-medium tracking-wider uppercase text-gold-200 backdrop-blur-md transition hover:border-gold-300 hover:bg-gold-400/15"
              >
                Skip Intro
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Center Stage: Left Nellore Greeting | Center Solid Flicker-Free Figure | Right Tech Summary */}
          <div className="relative z-10 w-full max-w-7xl flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 min-h-0 py-2">
            {/* Left Identity Panel */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex lg:col-span-4 flex-col items-start text-left"
            >
              <div className="glass-panel rounded-3xl p-6 max-w-sm border-gold-400/25">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-300 mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  Nellore, Andhra Pradesh
                </div>

                <h2 className="font-display text-3xl font-bold leading-tight text-white">
                  Hi, I&apos;m <span className="gold-gradient-text block">Ashika Reddy</span>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  I&apos;m from <span className="text-gold-200 font-semibold">Nellore</span>, pursuing B.Tech in
                  Computer Science Engineering at <span className="text-emerald-300 font-semibold">KL University</span>{' '}
                  with a <span className="text-gold-200 font-semibold">9.77 / 10 CGPA</span>.
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-400 border-l-2 border-gold-400/50 pl-3 italic">
                  &ldquo;I build intelligent digital experiences that solve real-world problems.&rdquo;
                </p>
              </div>
            </motion.div>

            {/* Center: 100% Solid, Zero-Flicker GPU-Composited Real Figure */}
            <div className="lg:col-span-4 relative flex flex-col items-center justify-end h-full max-h-[60vh] lg:max-h-[72vh] select-none">
              {!hasCustomVideo && (
                <>
                  <div
                    className="pointer-events-none absolute top-[14%] h-[58%] w-[95%] rounded-full blur-3xl opacity-55"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(212,175,55,0.32) 0%, rgba(16,185,129,0.14) 55%, transparent 80%)',
                    }}
                  />

                  <div
                    ref={figureRef}
                    className="relative h-full flex items-end justify-center"
                    style={{
                      transform: 'translate3d(0, 14px, 0) scale(0.56)',
                      transformOrigin: 'center bottom',
                      willChange: 'transform',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    <img
                      src="/images/ashika-stage-hero.png"
                      alt="M.V Ashika Reddy entering stage in tailored black business suit"
                      className="relative h-full w-auto max-h-[58vh] lg:max-h-[72vh] object-contain opacity-100 drop-shadow-[0_24px_56px_rgba(0,0,0,0.9)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'translateZ(0)',
                      }}
                      draggable={false}
                    />

                    {/* Ground contact shadow */}
                    <div
                      className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-5 w-40 rounded-[50%] blur-sm"
                      style={{
                        background:
                          'radial-gradient(ellipse, rgba(0,0,0,0.85) 0%, rgba(212,175,55,0.22) 55%, transparent 80%)',
                      }}
                    />
                  </div>
                </>
              )}
            </div>

            {/* Right Panel: Timed Technical Summary Chapters */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full max-w-sm rounded-3xl p-5 sm:p-6 ${
                    activeChapter.accent === 'gold' ? 'glass-panel border-gold-400/30' : 'glass-panel-emerald'
                  }`}
                >
                  <p
                    className={`font-mono text-[10px] uppercase tracking-[0.24em] mb-2 ${
                      activeChapter.accent === 'gold' ? 'text-gold-300' : 'text-emerald-300'
                    }`}
                  >
                    {activeChapter.label}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                    {activeChapter.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[11px] font-mono tracking-wide ${
                      activeChapter.accent === 'gold' ? 'text-emerald-300' : 'text-gold-200'
                    }`}
                  >
                    {activeChapter.highlight}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {activeChapter.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Timeline Scrubber */}
          <div className="relative z-20 flex flex-col items-center text-center w-full max-w-xl">
            <h1 className="lg:hidden font-display text-lg sm:text-2xl font-bold tracking-[0.08em] gold-gradient-text mb-1">
              Hi, I&apos;m Ashika Reddy • Nellore
            </h1>

            <div className="flex items-center gap-2 mb-2.5">
              {INTRO_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => jumpToChapter(chap.start)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === chapterIdx
                      ? 'w-8 bg-gradient-to-r from-gold-300 to-emerald-400'
                      : idx < chapterIdx
                      ? 'w-3 bg-emerald-400/70'
                      : 'w-3 bg-white/20 hover:bg-white/40'
                  }`}
                  title={`Jump to ${chap.title}`}
                  aria-label={`Jump to ${chap.title}`}
                />
              ))}
            </div>

            <div className="h-[2.5px] w-64 sm:w-80 overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-gold-400 via-gold-200 to-emerald-400"
                style={{ transform: 'scaleX(0)', willChange: 'transform' }}
              />
            </div>

            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
              {PROFILE.fullName} • {displaySec}s / 20s
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
