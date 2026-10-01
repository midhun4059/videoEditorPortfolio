import React from 'react';
import { User, Film, Music, Eye, Flame, MapPin } from 'lucide-react';
import { PROFILE } from '../data/projects';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Eye,
      title: 'Retention & Pacing',
      desc: 'Crafting hook-driven edits with micro-cadence and rhythm that keep viewers locked in through the last frame.',
    },
    {
      icon: Music,
      title: 'Sound Design & Foley',
      desc: 'Layering organic environmental acoustics, exhaust rumbles, knife chops, and deep sub-drops for sensory impact.',
    },
    {
      icon: Film,
      title: 'Cinematic Color Grading',
      desc: 'Developing cohesive film emulations, moody teal-and-orange grades, and highlight halation in DaVinci Resolve.',
    },
    {
      icon: Flame,
      title: 'Short-Form Narrative',
      desc: 'Translating commercial brands, travel stories, and culinary experiences into punchy 9:16 vertical reels.',
    },
  ];

  return (
    <section id="about" className="py-14 sm:py-24 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-[#0d0d0d] to-[#070707] border border-white/10 p-5 sm:p-12 lg:p-16">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e50914]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Avatar & Directorial Card */}
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-lg overflow-hidden border-2 border-white/10 shadow-2xl mb-4 sm:mb-6 group">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-3 flex items-center gap-1.5 text-[10px] font-mono text-zinc-300">
                <MapPin size={11} className="text-[#e50914]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] sm:text-xs font-mono text-[#e50914] tracking-widest uppercase">
                CREATIVE PROFILE
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
                {PROFILE.name}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-zinc-400">
                {PROFILE.role} · 3+ Years Experience
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
                <User size={14} />
                <span>ABOUT ME</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
                Crafting visual stories that stop the scroll.
              </h2>

              <p className="text-sm sm:text-lg text-zinc-300 font-sans leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-md bg-white/[0.02] border border-white/5 space-y-2 hover:border-[#e50914]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 text-white font-medium text-sm">
                      <div className="p-1.5 rounded bg-white/5 text-[#e50914]">
                        <Icon size={16} />
                      </div>
                      <span className="font-serif tracking-wide">{pillar.title}</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
