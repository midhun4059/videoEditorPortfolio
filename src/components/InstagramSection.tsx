import React from 'react';
import { Instagram, ArrowUpRight, Flame, Film } from 'lucide-react';
import { PROFILE, PORTRAIT_PROJECTS, Project } from '../data/projects';

interface InstagramSectionProps {
  onSelectProject: (project: Project) => void;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({ onSelectProject }) => {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto">
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-[#121212] via-[#0c0c0c] to-[#121212] border border-white/10 p-5 sm:p-12 lg:p-14">
        {/* Subtle decorative glow */}
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#e50914]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
          {/* Left Text & Call to Action */}
          <div className="space-y-3 sm:space-y-4 max-w-xl">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
              <Instagram size={15} />
              <span>MORE OF MY WORK</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Follow <span className="text-[#e50914]">@me_thuun</span> on Instagram
            </h3>

            <p className="text-xs sm:text-base text-zinc-300 font-sans leading-relaxed">
              Catch daily BTS timeline snapshots, sound design breakdowns, raw-to-graded color comparisons, and new vertical reel releases.
            </p>

            <div className="pt-1 sm:pt-2">
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-zinc-200 transition-colors shadow-xl group"
              >
                <Instagram size={15} />
                <span>View on Instagram</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Mini Reel Feed Cues (Clicking them opens modal on the site or links out) */}
          <div className="w-full lg:w-auto grid grid-cols-3 gap-2.5 sm:gap-3 max-w-md pt-2 lg:pt-0">
            {PORTRAIT_PROJECTS.slice(0, 3).map((reel) => (
              <div
                key={reel.id}
                onClick={() => onSelectProject(reel)}
                className="group relative aspect-[9/16] w-24 sm:w-28 rounded overflow-hidden bg-black border border-white/10 cursor-pointer shadow-lg hover:border-[#e50914] transition-all hover:scale-105"
                title={`Watch ${reel.title}`}
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity" />

                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-[10px] font-mono font-medium text-white block truncate">
                    {reel.title}
                  </span>
                  <span className="text-[8px] font-mono text-[#e50914] uppercase">
                    View Reel ↗
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
