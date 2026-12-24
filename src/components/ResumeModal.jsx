import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  // Close modal with Escape key & lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel flex flex-col w-full max-w-4xl h-[88vh] rounded-[2rem] border-gold-400/35 overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
          >
            {/* Header bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10 bg-navy-950/70">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold-400/35 bg-gold-400/12 text-gold-300">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white leading-tight">
                    {PROFILE.fullName} — Resume
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400">
                    B.Tech CSE • KL University • {PROFILE.cgpa} CGPA
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  New Tab
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="btn-gold shine-sweep inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-navy-950/80 text-slate-200 hover:border-gold-400 hover:text-gold-200 transition"
                  aria-label="Close resume viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="relative flex-1 bg-slate-900">
              <iframe
                src={`${PROFILE.resumeUrl}#view=FitH`}
                title="M.V Ashika Reddy Resume PDF"
                className="h-full w-full border-0"
              />
            </div>

            {/* Mobile fallback footer */}
            <div className="flex sm:hidden items-center justify-between px-4 py-3 border-t border-white/10 bg-navy-950/80 text-[11px] text-slate-300">
              <span>Can&apos;t scroll the PDF preview?</span>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-gold-300 underline"
              >
                Open Full PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
