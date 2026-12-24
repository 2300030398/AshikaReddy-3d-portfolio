import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectPreview from './ProjectPreviews';

function TiltProjectCard({ project, onOpen }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isGold = project.accent === 'gold';

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  return (
    <motion.article
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className={`reveal-up group relative flex flex-col rounded-[2rem] p-5 sm:p-6 h-full transition-shadow duration-500 ${
        isGold
          ? 'glass-panel hover:border-gold-400/50 hover:shadow-gold-strong'
          : 'glass-panel-emerald hover:border-emerald-400/55 hover:shadow-emerald'
      }`}
    >
      {/* Top Row: Project index + Role badge */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="font-mono text-xs tracking-[0.25em] text-slate-400">
          PROJECT {project.number} • {project.year}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider border ${
            isGold
              ? 'border-gold-400/40 bg-gold-400/12 text-gold-200'
              : 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200'
          }`}
        >
          {project.role}
        </span>
      </div>

      {/* Live Animated Interactive Preview */}
      <div
        onClick={() => onOpen(project)}
        className="relative h-[228px] sm:h-[240px] cursor-pointer rounded-2xl overflow-hidden transition duration-300 group-hover:scale-[1.015]"
      >
        <ProjectPreview type={project.previewType} />
      </div>

      {/* Content */}
      <div className="mt-5 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-bold text-white group-hover:text-gold-200 transition">
          {project.title}
        </h3>
        <p className={`text-xs font-semibold tracking-wide mt-1 ${isGold ? 'text-gold-300' : 'text-emerald-300'}`}>
          {project.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300/90 flex-1">{project.description}</p>

        {/* Key Metric Mini-Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-white/10 bg-navy-950/60 px-2.5 py-2">
              <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400">{m.label}</p>
              <p className="text-[11px] font-semibold text-white mt-0.5 truncate">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-slate-200"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded-full border border-gold-400/25 bg-gold-400/8 px-2.5 py-0.5 text-[10px] font-mono text-gold-200">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="btn-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <Layers className="w-3.5 h-3.5" />
            Details
          </button>

          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-gold-400/50 hover:text-gold-200"
          >
            <Github className="w-3.5 h-3.5" />
            {project.isProfileLink ? 'GitHub Profile' : 'Source Code'}
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold shine-sweep ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs"
            >
              Live Demo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="reveal-up max-w-2xl mb-14">
          <p className="section-eyebrow mb-3">03 / Featured Work</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Flagship <span className="emerald-gold-text">AI &amp; Full-Stack Projects</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/90">
            Real-world systems built with Python, Django, PostgreSQL, Gemini AI, Machine Learning, and responsive
            modern frontends. Hover to tilt in 3D or click any preview to inspect full architecture highlights.
          </p>
        </div>

        {/* 3 Flagship Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <TiltProjectCard key={project.id} project={project} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] p-6 sm:p-8 border-gold-400/35"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-navy-950/80 text-slate-200 hover:border-gold-400 hover:text-gold-200 transition"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="section-eyebrow mb-2">
                Project {activeProject.number} • {activeProject.role}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">{activeProject.title}</h3>
              <p className="mt-1 text-sm font-medium text-emerald-300">{activeProject.subtitle}</p>

              <div className="mt-5 h-[240px]">
                <ProjectPreview type={activeProject.previewType} />
              </div>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-200">{activeProject.description}</p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-gold-300 mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-gold-300 mb-3">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1 text-xs font-mono text-gold-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 pt-5 border-t border-white/10">
                <a
                  href={activeProject.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  <Github className="w-4 h-4" />
                  {activeProject.isProfileLink ? 'Visit GitHub Profile' : 'View Source Code'}
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs"
                  >
                    Open Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
