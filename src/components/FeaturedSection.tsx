import React from 'react';
import { Play, Film, ExternalLink, Clock, Layers } from 'lucide-react';
import { LANDSCAPE_PROJECTS, Project } from '../data/projects';

interface FeaturedSectionProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="featured" className="py-14 sm:py-20 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="mb-8 sm:mb-12 space-y-2">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
          <Film size={14} />
          <span>CINEMATIC SHOWCASES</span>
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
          Featured Landscape Edits
        </h2>
        <p className="text-xs sm:text-base text-zinc-400 max-w-xl font-sans">
          Two master widescreen cuts highlighting pacing, dynamic soundscapes, and color grading.
        </p>
      </div>

      {/* Landscape Cards (16:9) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
        {LANDSCAPE_PROJECTS.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group relative cursor-pointer select-none bg-[#0e0e0e] rounded-md overflow-hidden border border-white/10 hover:border-[#e50914]/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(229,9,20,0.2)] focus:outline-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            aria-label={`Open featured project: ${project.title}`}
          >
            {/* 16:9 Aspect Ratio Video Poster Area */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <img
                src={project.poster}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Scrims */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-black/20 to-black/40 pointer-events-none" />

              {/* Number and Duration Badges */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between text-[11px] sm:text-xs font-mono z-10">
                <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10">
                  FEATURE {project.number} / {project.totalInType}
                </span>
                <span className="flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10">
                  <Clock size={11} className="text-[#e50914]" />
                  <span>{project.duration}</span>
                </span>
              </div>

              {/* Center Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#e50914] group-hover:scale-110 group-hover:border-transparent transition-all duration-300 shadow-2xl">
                  <Play size={20} className="ml-1 fill-white" />
                </div>
              </div>
            </div>

            {/* Bottom Card Content */}
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-zinc-400">
                  <span className="text-[#e50914] font-medium">{project.category}</span>
                  <span>{project.aspectRatio} Widescreen</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-serif font-bold text-white group-hover:text-[#e50914] transition-colors">
                  {project.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed font-sans">
                {project.description}
              </p>

              {/* Editing Focus points */}
              <div className="pt-2 border-t border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 uppercase">
                  <Layers size={12} />
                  <span>Editorial Focus</span>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-zinc-300 font-mono">
                  {project.editingFocus.map((focus, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-zinc-400 text-[11px]"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer row */}
              <div className="flex items-center justify-between pt-2 text-xs text-zinc-400 font-mono">
                <div className="flex items-center gap-2">
                  <span>{project.tools.join(' · ')}</span>
                </div>
                <span className="flex items-center gap-1 text-white group-hover:text-[#e50914] font-medium transition-colors">
                  <span>Launch Theater</span>
                  <ExternalLink size={12} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
