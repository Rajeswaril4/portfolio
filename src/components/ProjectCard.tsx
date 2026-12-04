import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioLogic';

interface ProjectCardProps {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectProject }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.image]);
  const cardRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    setIsHovered(true);
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D tilt angles (max ±7.5 degrees)
    const rotateX = ((y - centerY) / centerY) * -7.5;
    const rotateY = ((x - centerX) / centerX) * 7.5;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.16,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: isHovered
          ? 'transform 0.08s ease-out, border-color 0.2s, box-shadow 0.2s'
          : 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.2s, box-shadow 0.2s',
      }}
      className="group relative rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/10 transition-all will-change-transform"
    >
      {/* 3D Dynamic Glare / Lighting Shading Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-2xl transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)`,
          opacity: glare.opacity,
        }}
      />

      <div style={{ transform: 'translateZ(15px)' }}>
        {/* Thumbnail Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800/70">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
              <Layers className="w-8 h-8 text-blue-400 mb-2" aria-hidden="true" />
              <span className="font-display text-sm font-semibold">{project.title}</span>
            </div>
          )}

          {/* Measured Scrim at bottom of image for index + primary category */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent pt-8 pb-3.5 px-5 flex items-center justify-between gap-2 text-xs text-slate-200">
            <span className="font-mono font-medium text-blue-300 truncate">
              {project.index}. {project.categories[0]}
            </span>
            <span className="font-mono tabular-nums text-slate-300 shrink-0">{project.year}</span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
            {project.subtitle}
          </p>

          <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Clean Unboxed Technology Metadata */}
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
            {project.technologies.join(' · ')}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div
        style={{ transform: 'translateZ(10px)' }}
        className="px-6 py-4 bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between gap-3 relative z-20"
      >
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/80 dark:border-blue-800/80 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all whitespace-nowrap shrink-0 shadow-2xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub repository for ${project.title}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-lg hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </article>
  );
};
