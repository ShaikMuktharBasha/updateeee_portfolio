import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, ArrowUpRight, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectCardProps {
  project: Project;
  index: number;
  selectedTech?: string | null;
  onSelectTech?: (tech: string) => void;
  onOpenDetail?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  index, 
  selectedTech, 
  onSelectTech,
  onOpenDetail,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 3D Perspective Tilt on Project Cards
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 25 });
  const springY = useSpring(y, { stiffness: 220, damping: 25 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-5deg', '5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    setMousePos({ x: mouseXPos, y: mouseYPos });
    x.set(mouseXPos / rect.width - 0.5);
    y.set(mouseYPos / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const visibleTechs = project.technologies.slice(0, 4);
  const extraTechCount = Math.max(0, project.technologies.length - 4);

  return (
    <div className="[perspective:1000px] h-full flex flex-col">
      <motion.article
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpenDetail?.(project)}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex flex-col flex-1 rounded-xl bg-white dark:bg-[#18191C] border border-[#E8E8E5] dark:border-[#272A2E] overflow-hidden transition-all duration-300 hover:border-[#526B83]/50 hover:shadow-xl cursor-pointer"
      >
      {/* Interactive Cursor Spotlight Radial Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
        style={{
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.12), transparent 75%)`,
        }}
      />

      {/* Animated Laser Border Beam Orbit */}
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full rounded-xl z-20 transition-opacity duration-300 ${
          index === 0 ? 'opacity-85 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-85'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="100%"
          height="100%"
          rx="12"
          fill="none"
          stroke={`url(#border-beam-${index})`}
          strokeWidth="2"
          strokeDasharray="90 340"
          className="animate-border-beam"
        />
        <defs>
          <linearGradient id={`border-beam-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3fd8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Compact Visual Thumbnail / Preview UI */}
      <div className="relative h-40 sm:h-44 w-full bg-[#FAFAF8] dark:bg-[#131416] overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.01]">
        <ProjectPreview type={project.previewType} isHovered={isHovered} />

        {/* Category Pill Tag Overlay */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-[#1B1D20]/95 backdrop-blur-xs text-[#526B83] dark:text-[#768FA6] border border-[#E8E8E5] dark:border-[#2C3036] shadow-2xs">
            {project.category}
          </span>
        </div>
      </div>

      {/* Compact Card Content & Meta */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Tagline & Index */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#737373] dark:text-[#9E9E9C] mb-1">
            <span className="text-[#526B83] dark:text-[#768FA6] font-medium tracking-wide truncate pr-2">
              {project.tagline}
            </span>
            <span className="shrink-0">{String(index + 1).padStart(2, '0')}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#171717] dark:text-[#EDEDEC] mb-1.5 flex items-center justify-between">
            <span>{project.title}</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${project.title} live project`}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-[#526B83] dark:text-[#768FA6] p-1 hover:scale-110 transform"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </h3>

          {/* Concise 2-Line Description */}
          <p className="text-xs text-[#737373] dark:text-[#9E9E9C] leading-relaxed mb-3.5 font-normal line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Bottom Section: Compact Tech Pills & Know More / Links */}
        <div className="pt-3 border-t border-[#E8E8E5] dark:border-[#272A2E]">
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
            {visibleTechs.map((tech) => {
              const isTechActive = selectedTech === tech;

              return (
                <button
                  key={tech}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTech?.(tech);
                  }}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95 ${
                    isTechActive
                      ? 'bg-[#1e3fd8] text-white dark:bg-[#38bdf8] dark:text-[#0b132b] font-semibold ring-2 ring-offset-1 ring-[#1e3fd8]/40 dark:ring-[#38bdf8]/50'
                      : 'bg-[#FAFAF8] dark:bg-[#1E2024] text-[#737373] dark:text-[#9E9E9C] border border-[#E8E8E5] dark:border-[#2A2E33] hover:border-[#526B83]/70 hover:text-[#171717] dark:hover:text-[#EDEDEC] hover:bg-white dark:hover:bg-[#25282D]'
                  }`}
                  title={isTechActive ? `Remove ${tech} filter` : `Filter by ${tech}`}
                >
                  {tech}
                </button>
              );
            })}
            {extraTechCount > 0 && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md text-[#737373] dark:text-[#9E9E9C] bg-[#FAFAF8] dark:bg-[#1E2024] border border-[#E8E8E5] dark:border-[#2A2E33]">
                +{extraTechCount}
              </span>
            )}
          </div>

          {/* Action Row: Click to Know More + Direct Links */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetail?.(project);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3fd8] dark:text-[#38bdf8] hover:underline cursor-pointer group/more"
            >
              <span>Click to know more</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/more:translate-x-0.5" />
            </button>

            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#171717] dark:text-[#EDEDEC] hover:text-[#526B83] dark:hover:text-[#768FA6] transition-colors"
                title="Live Deployment"
              >
                <span>Live</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`View ${project.title} source on GitHub`}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#737373] dark:text-[#9E9E9C] hover:text-[#171717] dark:hover:text-[#EDEDEC] transition-colors"
                  title="Source Code"
                >
                  <GithubIcon className="w-3 h-3" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
    </div>
  );
};
