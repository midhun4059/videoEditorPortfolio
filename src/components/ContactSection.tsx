import React, { useState } from 'react';
import { Mail, Instagram, Linkedin, Copy, Check, ArrowRight, Sparkles, MessageCircle, Send, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/projects';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [projectType, setProjectType] = useState('Short-form Reels');
  const [clientMessage, setClientMessage] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const subjectText = `Project Inquiry: ${projectType} - Midhun R Portfolio`;
  const bodyText = `Hello Midhun,\n\nI want to discuss a ${projectType} project.\n\nFootage Details & Timeline:\n${clientMessage}\n\nClient Email: ${clientEmail}\n\nLooking forward to collaborating!`;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const whatsappUrl = `https://wa.me/917902840609?text=${encodeURIComponent(`Hi Midhun, I want to discuss a ${projectType} project.\n\nMy Email: ${clientEmail || 'Not specified'}\nFootage Details: ${clientMessage || 'Available on request'}`)}`;

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);

    // Try triggering default mail client via hidden anchor or window.location
    try {
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-24 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0f0f0f] via-[#090909] to-[#050505] border border-white/10 p-5 sm:p-14 lg:p-20">
        {/* Subtle top cinematic bar */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#e50914] to-transparent opacity-80" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Direct Call to Action & Channels */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
              <Sparkles size={14} />
              <span>LET'S WORK TOGETHER</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
              Have a project in mind?
            </h2>

            <p className="text-sm sm:text-xl text-zinc-300 font-serif italic max-w-lg">
              Let's turn your footage into something people remember.
            </p>

            <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed max-w-md">
              Whether you need fast-turnaround Instagram reels, high-energy automotive promos, or documentary travel cuts, I bring rhythmic pacing, custom audio design, and precision color to every frame.
            </p>

            {/* Direct Contact Channels */}
            <div className="pt-3 sm:pt-6 space-y-3.5">
              {/* WhatsApp Direct Card (India: +91 7902840609) */}
              <a
                href="https://wa.me/917902840609?text=Hi%20Midhun%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 hover:border-[#25D366] max-w-md transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-full bg-[#25D366] text-black shrink-0 group-hover:scale-105 transition-transform">
                    <MessageCircle size={18} className="fill-black" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#25D366] uppercase tracking-wider block font-semibold">
                      Instant WhatsApp Chat
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-white font-medium block">
                      +91 7902840609
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] text-black text-xs font-mono font-bold group-hover:bg-[#20ba59] transition-colors">
                  <span>Chat</span>
                  <ArrowRight size={13} />
                </div>
              </a>

              {/* Email 1-click copy card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-3.5 rounded-md bg-white/[0.03] border border-white/10 max-w-md group hover:border-[#e50914]/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-white/5 text-[#e50914] shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">Direct Email</span>
                    <span className="text-xs sm:text-sm font-mono text-white select-all truncate block">
                      {PROFILE.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="self-end sm:self-center px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-xs text-zinc-300 font-mono flex items-center gap-1.5 transition-colors focus:outline-none"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels: Instagram & LinkedIn */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://wa.me/917902840609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#25D366]/15 hover:bg-[#25D366] hover:text-black text-xs font-mono text-[#25D366] transition-all border border-[#25D366]/30 font-medium"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp 7902840609</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors border border-white/10"
                >
                  <Linkedin size={14} className="text-[#0077b5]" />
                  <span>LinkedIn (midhun-r-)</span>
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors border border-white/10"
                >
                  <Instagram size={14} className="text-[#e50914]" />
                  <span>@me_thuun</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Project Inquiry Composer */}
          <div className="lg:col-span-6 bg-black/60 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-white/10 relative">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-lg font-serif font-bold text-white tracking-wide">
                Start a Conversation
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Direct to Midhun
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-sans mb-6">
              Enter your email and raw footage details to dispatch an inquiry to Midhun's inbox or WhatsApp.
            </p>

            <form onSubmit={handleSendInquiry} className="space-y-4">
              {/* Project Type Selector */}
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-2">
                  Project Scope
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Short-form Reels',
                    'Automotive Promo',
                    'Travel / Drone',
                    'Food / Culinary',
                    'Color Grading',
                    'Full Campaign',
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`px-3 py-2 rounded text-xs font-medium transition-all text-center border ${
                        projectType === type
                          ? 'bg-[#e50914] text-white border-transparent shadow-[0_0_10px_rgba(229,9,20,0.4)]'
                          : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client Email Input */}
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  Your Email Address <span className="text-[#e50914]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@agency.com"
                  className="w-full bg-[#141414] border border-white/10 rounded-md py-2.5 px-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e50914] transition-colors"
                />
              </div>

              {/* Footage Details & Message */}
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                  Footage Details & Project Requirements <span className="text-[#e50914]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                  placeholder="Describe your footage (e.g. 4K Sony S-Log3, raw clips count, desired music/sound design, turnaround date)..."
                  className="w-full bg-[#141414] border border-white/10 rounded-md py-2.5 px-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e50914] transition-colors resize-none"
                />
              </div>

              {/* Action Buttons: Email Dispatch + Instant WhatsApp */}
              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 py-3 rounded-md bg-[#e50914] hover:bg-red-600 text-white font-semibold text-xs tracking-wider uppercase transition-colors shadow-lg active:scale-95 group"
                >
                  <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                  <span>Send Project Email to Midhun</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold text-xs tracking-wider uppercase transition-colors shadow-md active:scale-95"
                >
                  <MessageCircle size={15} className="fill-black" />
                  <span>Send Details via WhatsApp (+91 7902840609)</span>
                </a>
              </div>
            </form>

            {/* Confirmation Dialog / Fallback Links when submitted */}
            {inquirySent && (
              <div className="mt-4 p-4 rounded-lg bg-[#141414] border border-white/15 animate-in fade-in duration-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
                    <Check size={16} />
                    <span>Inquiry Ready! Choose how to dispatch:</span>
                  </div>
                  <button
                    onClick={() => setInquirySent(false)}
                    className="text-zinc-500 hover:text-white"
                  >
                    <X size={15} />
                  </button>
                </div>

                <p className="text-[11px] text-zinc-300 font-sans">
                  We've prepared your message to <strong>{PROFILE.email}</strong>. If your browser didn't open your default email app, click below:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <a
                    href={gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors text-center"
                  >
                    <span>Open in Gmail (1-Click)</span>
                    <ExternalLink size={12} />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#25D366] text-black text-xs font-semibold hover:bg-[#20ba59] transition-colors text-center"
                  >
                    <MessageCircle size={13} className="fill-black" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
