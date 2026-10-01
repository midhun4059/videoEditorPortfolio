import React from 'react';
import { ArrowUp, Instagram, Mail, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/projects';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-[#030303] py-8 sm:py-12 px-4 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-xs text-zinc-500 font-mono text-center md:text-left">
        {/* Brand Cues */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-8 h-8 rounded-sm bg-[#121212] border border-white/10 flex items-center justify-center">
            <span className="font-serif font-bold text-xs text-white">MR</span>
          </div>
          <div className="text-left">
            <p className="text-zinc-300 font-sans font-medium text-xs sm:text-sm">
              MIDHUN R · VIDEO EDITOR
            </p>
            <p className="text-[10px] sm:text-[11px] text-zinc-600 mt-0.5">
              Cinematic Storytelling & Short-Form Content © 2026
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs">
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/917902840609"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#25D366] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded hover:bg-white/5 text-zinc-400 hover:text-white transition-colors text-xs"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
};
