import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Maximize,
  Minimize,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { Project, ALL_PROJECTS, PORTRAIT_PROJECTS } from '../data/projects';

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  // If active project is portrait, navigate within portrait reels; otherwise across all
  const projectList = project?.type === 'portrait' ? PORTRAIT_PROJECTS : ALL_PROJECTS;
  const currentIndex = project ? projectList.findIndex((p) => p.id === project.id) : -1;

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      onSelectProject(projectList[currentIndex - 1]);
    } else {
      onSelectProject(projectList[projectList.length - 1]);
    }
  }, [currentIndex, projectList, onSelectProject]);

  const handleNext = useCallback(() => {
    if (currentIndex < projectList.length - 1) {
      onSelectProject(projectList[currentIndex + 1]);
    } else {
      onSelectProject(projectList[0]);
    }
  }, [currentIndex, projectList, onSelectProject]);

  // Keyboard navigation & playback control
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, handlePrev, handleNext, onClose]);

  // Reset video state on project change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
    setCurrentTime(0);
  }, [project?.id]);

  if (!project) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const toggleFullscreen = () => {
    if (!modalContainerRef.current) return;
    if (!document.fullscreenElement) {
      modalContainerRef.current.requestFullscreen().catch(console.error);
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(console.error);
      setIsFullscreen(false);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isPortrait = project.aspectRatio === '9:16';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Video player for ${project.title}`}
    >
      {/* Modal Dialog Content Container */}
      <div
        ref={modalContainerRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full bg-[#0a0a0a] border border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col ${
          isPortrait ? 'max-w-4xl max-h-[96vh] sm:max-h-[92vh]' : 'max-w-5xl max-h-[96vh] sm:max-h-[92vh]'
        }`}
      >
        {/* Top Control Bar with Close and Next/Prev indicators */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/5 bg-[#050505]/90">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="w-2 h-2 rounded-full bg-[#e50914] shadow-[0_0_8px_#e50914]" />
            <span className="text-[10px] sm:text-xs font-mono tracking-wider sm:tracking-widest text-zinc-300 uppercase truncate max-w-[170px] sm:max-w-none">
              {project.type === 'portrait' ? 'PORTRAIT REEL' : 'LANDSCAPE'} · {project.number} / {project.totalInType}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Prev Reel */}
            <button
              onClick={handlePrev}
              className="p-1 sm:p-1.5 text-zinc-400 hover:text-white rounded hover:bg-white/5 transition-colors focus:outline-none"
              title="Previous reel (Left Arrow)"
              aria-label="Previous reel"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Next Reel */}
            <button
              onClick={handleNext}
              className="p-1 sm:p-1.5 text-zinc-400 hover:text-white rounded hover:bg-white/5 transition-colors focus:outline-none"
              title="Next reel (Right Arrow)"
              aria-label="Next reel"
            >
              <ChevronRight size={18} />
            </button>

            <div className="w-px h-4 bg-white/10 mx-0.5 sm:mx-1" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1 sm:p-1.5 text-zinc-400 hover:text-white rounded hover:bg-white/5 transition-colors focus:outline-none"
              title="Close modal (Esc)"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body: Split Layout */}
        <div
          className={`flex-1 overflow-y-auto grid ${
            isPortrait
              ? 'grid-cols-1 md:grid-cols-12'
              : 'grid-cols-1 md:grid-cols-12'
          }`}
        >
          {/* Left: Video Player Section */}
          <div
            className={`relative bg-black flex flex-col justify-center items-center p-3 sm:p-4 ${
              isPortrait ? 'md:col-span-6 lg:col-span-5' : 'md:col-span-7'
            }`}
          >
            <div
              className={`relative overflow-hidden rounded bg-black shadow-2xl flex items-center justify-center ${
                isPortrait
                  ? 'aspect-[9/16] w-full max-w-[280px] sm:max-w-[340px] md:max-w-none max-h-[50vh] sm:max-h-[60vh] md:max-h-[70vh]'
                  : 'aspect-video w-full'
              }`}
            >
              <video
                ref={videoRef}
                src={project.video}
                poster={project.poster}
                autoPlay
                playsInline
                loop
                muted={isMuted}
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Center Play Overlay Icon when paused */}
              {!isPlaying && (
                <div
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                    <Play size={24} className="ml-1 fill-white" />
                  </div>
                </div>
              )}
            </div>

            {/* In-Modal Timeline & Player Bar */}
            <div className="w-full mt-3 px-2 space-y-2">
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#e50914]"
                aria-label="Video scrubber"
              />

              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="hover:text-white transition-colors"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="hover:text-white transition-colors"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>

                  <span>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <button
                  onClick={toggleFullscreen}
                  className="hover:text-white transition-colors"
                  aria-label="Fullscreen toggle"
                >
                  {isFullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Project Information Section */}
          <div
            className={`p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6 ${
              isPortrait ? 'md:col-span-6 lg:col-span-7' : 'md:col-span-5'
            }`}
          >
            <div className="space-y-4 sm:space-y-6">
              {/* Category and Title */}
              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono text-zinc-400">
                  <span className="text-[#e50914] font-medium tracking-wide uppercase">
                    {project.category}
                  </span>
                  <span>{project.aspectRatio} Aspect</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {project.title}
                </h2>

                <p className="text-xs sm:text-sm font-serif italic text-zinc-300">
                  {project.tagline}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  Editorial Breakdown
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                  {project.description}
                </p>
              </div>

              {/* Editing Focus points */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  <Sparkles size={13} className="text-[#e50914]" />
                  <span>Key Editing Decisions</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300 font-sans">
                  {project.editingFocus.map((focus, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#e50914]" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools Used */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  <Sliders size={13} className="text-zinc-500" />
                  <span>Toolkit & Pipeline</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions: View on Instagram & Quick Navigation */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={project.instagramUrl || 'https://instagram.com/me_thuun'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-colors shadow-lg"
              >
                <Instagram size={15} />
                <span>View on Instagram ↗</span>
              </a>

              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <button
                  onClick={handlePrev}
                  className="hover:text-white transition-colors"
                >
                  ← Prev Reel
                </button>
                <span className="text-zinc-700">·</span>
                <button
                  onClick={handleNext}
                  className="hover:text-white transition-colors"
                >
                  Next Reel →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
