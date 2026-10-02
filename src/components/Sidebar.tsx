import React from 'react';
import { Home, Film, Sparkles, User, Wrench, Mail, Instagram, Sliders, Camera } from 'lucide-react';
import { PROFILE } from '../data/projects';

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'featured', label: 'Featured', icon: Film },
    { id: 'reels', label: 'Reels', icon: Sparkles },
    { id: 'about', label: 'About', icon: User },
    { id: 'tools', label: 'Toolkit', icon: Wrench },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];
  
  // { id: 'single-shots', label: 'Single-Shots', icon: Sliders },
  // { id: 'captured-stills', label: 'Captured Stills', icon: Camera },
  return (
    <aside
      className="hidden md:flex flex-col justify-between fixed left-0 top-0 bottom-0 w-20 lg:w-64 bg-[#050505]/95 border-r border-white/5 z-40 backdrop-blur-md transition-all duration-300 select-none"
      aria-label="Primary Navigation"
    >
      {/* Top Branding */}
      <div>
        <div className="h-20 flex items-center px-4 lg:px-6 border-b border-white/5">
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-3 group text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e50914]"
            aria-label="Midhun R Homepage"
          >
            {/* Custom MR Cinematic Logo */}
            <div className="relative w-10 h-10 rounded-sm bg-gradient-to-br from-[#141414] to-[#0a0a0a] border border-white/10 flex items-center justify-center transition-transform group-hover:scale-105 group-hover:border-[#e50914]/50">
              <span className="font-serif tracking-widest text-lg font-bold text-white group-hover:text-[#e50914] transition-colors">
                MR
              </span>
              <span className="absolute bottom-1 right-1.5 w-1 h-1 rounded-full bg-[#e50914]" />
            </div>

            <div className="hidden lg:flex flex-col">
              <span className="text-sm font-semibold tracking-wider text-white">
                MIDHUN R
              </span>
              <span className="text-[10px] tracking-widest text-zinc-400 font-mono">
                VIDEO EDITOR
              </span>
            </div>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 lg:p-4 space-y-1 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3.5 px-3 py-3 rounded-md text-sm font-medium transition-all group relative focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e50914] ${
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {/* Active Red Indicator bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#e50914] rounded-r-full shadow-[0_0_8px_#e50914]" />
                )}

                <Icon
                  size={19}
                  className={`transition-colors shrink-0 ${
                    isActive ? 'text-[#e50914]' : 'text-zinc-400 group-hover:text-white'
                  }`}
                />

                <span className="hidden lg:inline-block tracking-wide">
                  {item.label}
                </span>

                {item.id === 'reels' && (
                  <span className="hidden lg:inline-block ml-auto text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-zinc-300 font-mono">
                    5
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Quick Link & Status */}
      <div className="p-3 lg:p-4 border-t border-white/5 space-y-2.5">
        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.03] transition-colors group"
          title="Follow on Instagram"
        >
          <Instagram size={16} className="text-zinc-400 group-hover:text-[#e50914] transition-colors shrink-0" />
          <span className="hidden lg:inline truncate font-mono">@me_thuun</span>
        </a>

        {/* Ambient streaming badge */}
        <div className="hidden lg:flex items-center justify-between px-3 py-2 rounded bg-black/40 border border-white/5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] text-zinc-400">Available for Edits</span>
          </div>
          <span className="text-[10px] text-zinc-400 font-mono">2026</span>
        </div>
      </div>
    </aside>
  );
};
