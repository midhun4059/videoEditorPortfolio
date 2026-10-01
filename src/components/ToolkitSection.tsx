import React from 'react';
import { Wrench, CheckCircle2, Sliders, Scissors, Palette, Volume2, Move, BookOpen, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/projects';

export const ToolkitSection: React.FC = () => {
  const disciplineIcons = [
    { title: 'Video Editing', icon: Scissors, desc: 'Pacing, multi-cam cut downs, story structure' },
    { title: 'Color Grading', icon: Palette, desc: 'Film emulation, mood curves, node-based workflows' },
    { title: 'Sound Design', icon: Volume2, desc: 'Foley layering, atmospheric beds, beat synchronicity' },
    { title: 'Motion Graphics', icon: Move, desc: 'Kinetic typography, match cuts, visual overlays' },
    { title: 'Storytelling', icon: BookOpen, desc: 'Narrative arcs, tension building, emotional payoff' },
    { title: 'Short-form Content', icon: Smartphone, desc: 'Hook optimization, 9:16 retention dynamics' },
  ];

  return (
    <section id="tools" className="py-14 sm:py-20 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
      <div className="space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
            <Wrench size={14} />
            <span>TOOLS & DISCIPLINES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Tools I Use
          </h2>
          <p className="text-xs sm:text-base text-zinc-400 max-w-xl font-sans">
            Industry-standard NLE software, color suites, and craft techniques powering every render.
          </p>
        </div>

        {/* Software Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {PROFILE.software.map((sw, index) => (
            <div
              key={index}
              className="p-5 rounded-md bg-[#0e0e0e] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-3 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-serif font-bold text-white group-hover:text-[#e50914] transition-colors">
                    {sw.name}
                  </h3>
                  <span className="text-[11px] font-mono text-[#e50914] font-medium">
                    {sw.level}
                  </span>
                </div>
                <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white">
                  <Sliders size={15} />
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                {sw.specialty}
              </p>
            </div>
          ))}
        </div>

        {/* Core Disciplines Strip */}
        <div className="pt-6 border-t border-white/5 space-y-6">
          <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            Core Editing Disciplines
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {disciplineIcons.map((disc, idx) => {
              const Icon = disc.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded bg-white/[0.02] border border-white/5 hover:border-[#e50914]/50 transition-colors flex flex-col items-start space-y-2"
                >
                  <Icon size={17} className="text-[#e50914]" />
                  <span className="text-xs font-medium text-white">{disc.title}</span>
                  <span className="text-[10px] text-zinc-400 font-sans leading-tight">
                    {disc.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
