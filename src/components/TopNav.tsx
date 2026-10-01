import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Instagram, Mail, Check, X, Menu, ArrowRight } from 'lucide-react';
import { PROFILE, Project } from '../data/projects';

interface TopNavProps {
  onSelectProject: (project: Project) => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const TopNav: React.FC<TopNavProps> = ({ onNavigate }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-16 md:h-20 bg-[#050505]/85 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 flex items-center justify-between transition-all">
        {/* Mobile Left Brand & Nav Trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white rounded-md hover:bg-white/5 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-2 group text-left"
          >
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#181818] to-[#0a0a0a] border border-white/10 flex items-center justify-center">
              <span className="font-serif font-bold text-sm text-white">MR</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-wider text-white">MIDHUN R</span>
              <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">Video Editor</span>
            </div>
          </button>
        </div>

        {/* Desktop Left Breadcrumb / Category cues */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono tracking-wide">
            <span className="text-zinc-500 uppercase tracking-widest">Client Portfolio</span>
            <span className="text-zinc-700">/</span>
            <button
              onClick={() => onNavigate('featured')}
              className="hover:text-white transition-colors"
            >
              Landscape Showreels
            </button>
            <span className="text-zinc-700">·</span>
            <button
              onClick={() => onNavigate('reels')}
              className="hover:text-white transition-colors"
            >
              Vertical Reels (9:16)
            </button>
            <span className="text-zinc-700">·</span>
            <button
              onClick={() => onNavigate('single-shots')}
              className="hover:text-white transition-colors text-zinc-300"
            >
              Single-Shots & Stills
            </button>
          </div>
        </div>

        {/* Right Action Island: Clean Client-Facing Portfolio Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Instagram Link Button */}
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors border border-white/10"
            title="Follow Midhun on Instagram"
          >
            <Instagram size={13} className="text-[#e50914]" />
            <span className="hidden sm:inline">@me_thuun</span>
          </a>

          {/* Quick Work Inquiry / Contact CTA Button */}
          <button
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e50914]/15 hover:bg-[#e50914] text-xs font-mono text-white transition-all border border-[#e50914]/30 hover:border-[#e50914]"
          >
            <span>Inquire</span>
            <ArrowRight size={12} />
          </button>

          {/* Profile Avatar & Account Menu: "[profile avatar] Midhun ▼" */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white/5 transition-all text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e50914] group"
              aria-label="User Account Menu"
              aria-expanded={profileOpen}
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 group-hover:border-[#e50914] transition-colors">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-white group-hover:text-zinc-200 hidden sm:inline">
                Midhun
              </span>
              <ChevronDown
                size={14}
                className={`text-zinc-400 transition-transform duration-200 ${
                  profileOpen ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-12 w-64 bg-[#0d0d0d] border border-white/10 rounded-lg shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Account Header */}
                <div className="flex items-center gap-3 p-2 pb-3 border-b border-white/10">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide">{PROFILE.name}</h3>
                    <p className="text-[10px] text-zinc-400 font-mono">{PROFILE.role}</p>
                    <span className="text-[9px] text-[#e50914] font-medium tracking-wide">
                      {PROFILE.experience}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="py-2 space-y-1">
                  <button
                    onClick={() => {
                      onNavigate('about');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-zinc-300 hover:text-white hover:bg-white/5 rounded transition-colors text-left"
                  >
                    <span>View Profile & Bio</span>
                    <span className="text-[10px] font-mono text-zinc-400">About</span>
                  </button>

                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-zinc-300 hover:text-white hover:bg-white/5 rounded transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Instagram size={13} className="text-zinc-400" />
                      <span>Instagram</span>
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">@me_thuun ↗</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-zinc-300 hover:text-white hover:bg-white/5 rounded transition-colors text-left"
                  >
                    <span className="flex items-center gap-2">
                      <Mail size={13} className="text-zinc-400" />
                      <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                    </span>
                    {copiedEmail ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <span className="text-[10px] text-zinc-400 font-mono">Click</span>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('contact');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-white bg-[#e50914] hover:bg-[#b80710] rounded transition-colors text-left font-medium mt-1"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-[#050505]/95 backdrop-blur-2xl flex flex-col p-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#181818] to-[#0a0a0a] border border-white/10 flex items-center justify-center">
                <span className="font-serif font-bold text-sm text-white">MR</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">MIDHUN R</p>
                <p className="text-[10px] font-mono text-zinc-400">VIDEO EDITOR & COLORIST</p>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-md hover:bg-white/5"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex-1 py-8 space-y-4">
            {[
              { id: 'hero', label: 'Home Featured' },
              { id: 'featured', label: 'Landscape Showreels (16:9)' },
              { id: 'reels', label: 'Selected Reels (9:16)' },
              { id: 'about', label: 'About Midhun R' },
              { id: 'tools', label: 'Editing Toolkit' },
              { id: 'single-shots', label: 'Single-Shot Graded Takes' },
              { id: 'captured-stills', label: 'Captured Stills' },
              { id: 'contact', label: "Let's Work Together" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left text-lg font-serif tracking-wide text-zinc-300 hover:text-white hover:translate-x-2 transition-all flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-zinc-400 font-mono">→</span>
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded bg-white/5 text-xs font-medium text-white hover:bg-white/10"
            >
              <Instagram size={15} />
              <span>Follow @me_thuun</span>
            </a>
            <p className="text-center text-[10px] text-zinc-400 font-mono">
              midhunrpillai4059@gmail.com
            </p>
          </div>
        </div>
      )}
    </>
  );
};
