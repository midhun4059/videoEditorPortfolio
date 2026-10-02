import React, { useState, useRef } from 'react';
import { Play, Sparkles, Instagram, Maximize2 } from 'lucide-react';
import { PORTRAIT_PROJECTS, Project } from '../data/projects';

interface ReelsSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenReelsFeed?: (projectId?: string) => void;
}

export const ReelsSection: React.FC<ReelsSectionProps> = ({ onSelectProject, onOpenReelsFeed }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleMouseEnter = (id: string) => {
    setHoveredId(id);
    const video = videoRefs.current[id];
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {
        // Safe autoplay catch
      });
    }
  };

  const handleMouseLeave = (id: string) => {
    setHoveredId(null);
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const firstRow = PORTRAIT_PROJECTS.slice(0, 3);
  const secondRow = PORTRAIT_PROJECTS.slice(3, 5);

  const renderCard = (project: Project) => {
    const isHovered = hoveredId === project.id;

    return (
      <div
        key={project.id}
        onMouseEnter={() => handleMouseEnter(project.id)}
        onMouseLeave={() => handleMouseLeave(project.id)}
        onClick={() => onSelectProject(project)}
        className="group relative cursor-pointer select-none transition-all duration-300 ease-out transform hover:-translate-y-1.5 focus:outline-none"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectProject(project);
          }
        }}
        aria-label={`View reel: ${project.title}, ${project.category}`}
      >
        {/* Card Container with strict 9:16 Aspect Ratio */}
        <div className="relative aspect-[9/16] w-full rounded-md overflow-hidden bg-[#101010] border border-white/10 group-hover:border-[#e50914]/80 group-hover:shadow-[0_12px_36px_rgba(0,0,0,0.8),0_0_20px_rgba(229,9,20,0.25)] transition-all duration-300">
          {/* Static Poster Image */}
          <img
            src={project.poster}
            alt={project.title}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              isHovered ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />

          {/* Hover Video Element - Preload metadata only, plays exclusively on hover */}
          <video
            ref={(el) => {
              videoRefs.current[project.id] = el;
            }}
            src={project.video}
            poster={project.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Film Grain & Dark Gradient Vignettes */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-black/30 to-black/60 opacity-80 group-hover:opacity-90 transition-opacity" />

          {/* Top Info Bar: Project Counter & Aspect Ratio */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono z-10">
            <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10">
              {project.number} / {project.totalInType}
            </span>

            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-zinc-400 border border-white/10 group-hover:text-white transition-colors">
              <Maximize2 size={11} />
              <span>9:16</span>
            </div>
          </div>

          {/* Center Play Button Indicator (Pops on hover or idle state) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center bg-black/60 backdrop-blur-md border border-white/20 transition-all duration-300 ${
                isHovered
                  ? 'scale-110 bg-[#e50914] text-white border-transparent shadow-[0_0_20px_#e50914]'
                  : 'text-zinc-200 opacity-90'
              }`}
            >
              <Play
                size={18}
                className={`ml-0.5 ${isHovered ? 'fill-white' : 'fill-current'}`}
              />
            </div>
          </div>

          {/* Bottom Information Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-4 z-10 space-y-1.5 transition-transform duration-300">
            {/* Duration and Category Strip */}
            <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <div className="flex items-center gap-1.5 text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e50914]" />
                <span>{project.duration}</span>
              </div>
              <span className="text-[11px] text-zinc-400 truncate max-w-[140px]">
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-serif font-bold text-white tracking-wide group-hover:text-[#e50914] transition-colors line-clamp-1">
              {project.title}
            </h3>

            {/* Micro Tagline (reveals nicely on hover) */}
            <p className="text-xs text-zinc-400 font-sans line-clamp-1 group-hover:text-zinc-300 transition-colors">
              {project.tagline}
            </p>

            {/* Hover Tool Strip */}
            <div
              className={`pt-1 flex items-center gap-2 text-[10px] font-mono text-zinc-400 transition-all duration-200 ${
                isHovered ? 'opacity-100 max-h-6' : 'opacity-0 max-h-0 overflow-hidden'
              }`}
            >
              <span>{project.tools[0]}</span>
              <span>·</span>
              <span>{project.tools[1] || 'Color Grade'}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="reels" className="py-14 sm:py-20 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="mb-8 sm:mb-12 space-y-3">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
          <Sparkles size={14} />
          <span>MY REELS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
              5 Reels. 5 Stories.
            </h2>
            <p className="text-xs sm:text-base text-zinc-400 mt-1.5 sm:mt-2 max-w-xl font-sans">
              A curated collection of short-form edits, cinematic stories and social content engineered for high retention and visual impact.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs font-mono text-zinc-400">
            {onOpenReelsFeed && (
              <button
                onClick={() => onOpenReelsFeed()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#e50914] text-white hover:bg-red-600 font-semibold transition-all shadow-[0_0_12px_rgba(229,9,20,0.35)] active:scale-95"
              >
                <Play size={12} className="fill-white" />
                <span>Open Vertical Reels Feed</span>
              </button>
            )}
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>5 Vertical Master Reels</span>
            </span>
            <span className="text-zinc-700">|</span>
            <a
              href="https://instagram.com/me_thuun"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-zinc-300 hover:text-[#e50914] transition-colors"
            >
              <Instagram size={13} />
              <span>@me_thuun</span>
            </a>
          </div>
        </div>
      </div>

      {/* Portrait Reels Layout: 3 cards in Row 1, 2 cards Centered in Row 2 */}
      <div className="space-y-6 lg:space-y-8">
        {/* Row 1: 3 Portrait Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {firstRow.map((project) => renderCard(project))}
        </div>

        {/* Row 2: 2 Centered Portrait Cards on Desktop */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 lg:gap-8">
          {secondRow.map((project) => (
            <div key={project.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)]">
              {renderCard(project)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
