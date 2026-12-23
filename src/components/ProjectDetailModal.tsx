import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectTech?: (tech: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectTech,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#18191C] border border-[#E8E8E5] dark:border-[#272A2E] shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-white/90 dark:bg-[#18191C]/90 border border-[#E8E8E5] dark:border-[#2A2E33] text-[#737373] hover:text-[#171717] dark:hover:text-white transition-colors shadow-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Full Visual Preview Banner */}
            <div className="relative h-52 sm:h-60 w-full bg-[#FAFAF8] dark:bg-[#131416] overflow-hidden">
              <ProjectPreview type={project.previewType} isHovered={true} />
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#1B1D20]/95 backdrop-blur-xs text-[#526B83] dark:text-[#768FA6] border border-[#E8E8E5] dark:border-[#2C3036] shadow-2xs">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-mono text-[#526B83] dark:text-[#768FA6] font-medium tracking-wide block mb-1">
                  {project.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] dark:text-[#EDEDEC]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-[#525252] dark:text-[#A3A3A0] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Key Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="p-4 rounded-xl bg-[#FAFAF8] dark:bg-[#131416] border border-[#E8E8E5] dark:border-[#272A2E] space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#526B83] dark:text-[#768FA6] font-semibold">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Key Engineering Highlights</span>
                  </div>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#171717] dark:text-[#EDEDEC]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Full Technology Stack */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] dark:text-[#9E9E9C] block mb-2.5">
                  Technology Stack (Click to filter)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => {
                        onSelectTech?.(tech);
                        onClose();
                      }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#FAFAF8] dark:bg-[#1E2024] text-[#525252] dark:text-[#CBD5E1] border border-[#E8E8E5] dark:border-[#2A2E33] hover:border-[#1e3fd8] dark:hover:border-[#38bdf8] hover:text-[#1e3fd8] dark:hover:text-[#38bdf8] transition-colors cursor-pointer"
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E8E8E5] dark:border-[#272A2E] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#171717] dark:bg-[#EDEDEC] text-white dark:text-[#171717] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E8E8E5] dark:border-[#2A2E33] bg-[#FAFAF8] dark:bg-[#202226] text-xs font-medium text-[#171717] dark:text-[#EDEDEC] hover:border-[#526B83] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
