import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Volume2,
  VolumeX,
  Play,
  ChevronUp,
  ChevronDown,
  ArrowLeft,
  Music,
  Send,
  Info,
  Repeat,
  X
} from 'lucide-react';
import { DynamicSingleShot, INITIAL_SINGLE_SHOTS } from '../data/mediaUploadRegistry';
import { PROFILE } from '../data/projects';

interface ReelsExperienceModalProps {
  initialShotId?: string;
  onClose: () => void;
}

export const ReelsExperienceModal: React.FC<ReelsExperienceModalProps> = ({
  initialShotId,
  onClose,
}) => {
  const [shots] = useState<DynamicSingleShot[]>(INITIAL_SINGLE_SHOTS);
  const [orientationFilter, setOrientationFilter] = useState<'all' | 'vertical' | 'horizontal'>('all');

  const filteredShots = shots.filter((s) => {
    if (orientationFilter === 'all') return true;
    return s.orientation === orientationFilter;
  });

  const [currentIndex, setCurrentIndex] = useState(() => {
    if (!initialShotId) return 0;
    const found = INITIAL_SINGLE_SHOTS.findIndex((s) => s.id === initialShotId);
    return found !== -1 ? found : 0;
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [likesState, setLikesState] = useState<{ [id: string]: { liked: boolean; count: number } }>({});
  const [savedState, setSavedState] = useState<{ [id: string]: boolean }>({});
  const [showComments, setShowComments] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);
  const [commentsList, setCommentsList] = useState<{ [id: string]: string[] }>({
    'single-v1': ['The green tones are insane! What LUT is this?', 'Smooth camera work for handheld', 'DaVinci color grade on point 👏'],
    'single-v2': ['That 650 rumble sounds so crisp', 'Nocturnal highlights are kept so well', 'Cine prime bokeh is unmatched 🔥'],
    'single-v3': ['Pure monsoon tranquility 🌧️', 'Color separation between water and palms is elite', 'Need a full film on this'],
    'single-h1': ['Widescreen mist landscape is majestic', 'Incredible dynamic range preservation'],
    'single-h2': ['Rain reflections and warm porch lights look magical'],
  });
  const [newComment, setNewComment] = useState('');

  const videoRefs = useRef<{ [id: string]: HTMLVideoElement | null }>({});
  const touchStartY = useRef(0);
  const touchCurrentY = useRef(0);

  // Initialize likes count
  useEffect(() => {
    const initialLikes: { [id: string]: { liked: boolean; count: number } } = {};
    shots.forEach((s) => {
      initialLikes[s.id] = { liked: false, count: s.likesCount };
    });
    setLikesState(initialLikes);
  }, [shots]);

  const activeShot: DynamicSingleShot =
    filteredShots[currentIndex] || filteredShots[0] || shots[0];

  // Play active video, pause and reset all others
  useEffect(() => {
    filteredShots.forEach((s, idx) => {
      const vid = videoRefs.current[s.id];
      if (vid) {
        if (idx === currentIndex) {
          vid.currentTime = 0;
          if (isPlaying) {
            vid.play().catch(() => {});
          }
        } else {
          vid.pause();
          vid.currentTime = 0;
        }
      }
    });
  }, [currentIndex, isPlaying, filteredShots]);

  const handleNext = useCallback(() => {
    if (currentIndex < filteredShots.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0); // loop
    }
  }, [currentIndex, filteredShots.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(filteredShots.length - 1); // loop
    }
  }, [currentIndex, filteredShots.length]);

  // Touch Swipe & Drag Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchCurrentY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchCurrentY.current = e.touches[0].clientY;
    const delta = touchCurrentY.current - touchStartY.current;
    if ((currentIndex === 0 && delta > 0) || (currentIndex === filteredShots.length - 1 && delta < 0)) {
      setDragOffset(delta * 0.35);
    } else {
      setDragOffset(delta);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    const diff = touchCurrentY.current - touchStartY.current;
    if (diff < -65) {
      handleNext();
    } else if (diff > 65) {
      handlePrev();
    }
    setDragOffset(0);
    touchStartY.current = 0;
    touchCurrentY.current = 0;
  };

  // Wheel swipe support
  const lastScrollTime = useRef(0);
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastScrollTime.current < 480) return;
    if (Math.abs(e.deltaY) > 35) {
      lastScrollTime.current = now;
      if (e.deltaY > 0) handleNext();
      else handlePrev();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  const togglePlay = () => {
    const vid = videoRefs.current[activeShot.id];
    if (!vid) return;
    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    filteredShots.forEach((s) => {
      const vid = videoRefs.current[s.id];
      if (vid) vid.muted = next;
    });
  };

  const handleToggleLike = (id: string) => {
    setLikesState((prev) => {
      const current = prev[id] || { liked: false, count: activeShot.likesCount };
      const nextLiked = !current.liked;
      return {
        ...prev,
        [id]: {
          liked: nextLiked,
          count: nextLiked ? current.count + 1 : current.count - 1
        }
      };
    });
  };

  const handleToggleSave = (id: string) => {
    setSavedState((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentsList((prev) => ({
      ...prev,
      [activeShot.id]: [...(prev[activeShot.id] || []), newComment.trim()]
    }));
    setNewComment('');
  };

  const activeComments = commentsList[activeShot.id] || [];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#000]/95 backdrop-blur-2xl flex items-center justify-center p-0 sm:p-4 select-none animate-in fade-in duration-200"
      onWheel={handleWheel}
      role="dialog"
      aria-modal="true"
    >
      {/* Top Mobile Bar */}
      <div className="absolute top-0 inset-x-0 h-16 z-40 bg-gradient-to-b from-black/85 via-black/40 to-transparent flex items-center justify-between px-4 sm:px-6 pointer-events-auto">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-white/90 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Back to portfolio"
        >
          <ArrowLeft size={20} />
          <span className="text-xs font-mono tracking-wider uppercase hidden sm:inline">Back to Portfolio</span>
        </button>

        {/* Orientation Filter Switcher: All / 9:16 / 16:9 */}
        <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-full border border-white/15">
          {(['all', 'vertical', 'horizontal'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setOrientationFilter(filter);
                setCurrentIndex(0);
              }}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase transition-colors ${
                orientationFilter === filter
                  ? 'bg-[#e50914] text-white font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {filter === 'all' ? 'All Takes' : filter === 'vertical' ? '9:16 Reels' : '16:9 Wide'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSpecs(!showSpecs)}
            className="p-2 text-zinc-300 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            title="Colorist Specs & Camera"
          >
            <Info size={19} />
          </button>

          <button
            onClick={toggleMute}
            className="p-2 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/15 hover:bg-black/80 transition-colors"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>
      </div>

      {/* Desktop Floating Next / Prev Navigation Buttons */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute right-8 sm:right-16 z-40 pointer-events-auto">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-black/70 hover:bg-[#e50914] text-white border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl"
          title="Previous Single-Shot (Scroll Up)"
        >
          <ChevronUp size={22} />
        </button>
        <span className="text-[11px] font-mono text-zinc-400">
          {currentIndex + 1} / {filteredShots.length}
        </span>
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-black/70 hover:bg-[#e50914] text-white border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl"
          title="Next Single-Shot (Scroll Down)"
        >
          <ChevronDown size={22} />
        </button>
      </div>

      {/* Main Reels Center Column Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-full sm:h-[92vh] max-w-sm sm:max-w-md bg-[#050505] sm:border sm:border-white/10 sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-center items-center"
      >
        {/* Animated Vertical Sliding Track */}
        <div
          className="w-full h-full relative"
          style={{
            transform: `translateY(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
            transition: isDragging
              ? 'none'
              : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          {filteredShots.map((shot, idx) => {
            const isShotActive = idx === currentIndex;
            const shotLiked = likesState[shot.id]?.liked || false;
            const shotLikes = likesState[shot.id]?.count ?? shot.likesCount;
            const shotSaved = savedState[shot.id] || false;
            const shotComments = commentsList[shot.id] || [];

            return (
              <div
                key={shot.id}
                className="w-full h-full relative flex items-center justify-center bg-black overflow-hidden select-none"
              >
                {/* Video Player */}
                <video
                  ref={(el) => {
                    videoRefs.current[shot.id] = el;
                  }}
                  src={shot.videoUrl}
                  poster={shot.posterUrl}
                  loop
                  playsInline
                  muted={isMuted}
                  onClick={togglePlay}
                  className={`w-full h-full cursor-pointer ${
                    shot.orientation === 'horizontal' ? 'object-contain' : 'object-cover'
                  }`}
                />

                {/* Badge indicator */}
                <div className="absolute top-16 left-4 z-20 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-[#e50914] border border-[#e50914]/40 font-bold tracking-wider">
                    {shot.orientation === 'vertical' ? '9:16 UNCUT REEL' : '16:9 CONTINUOUS TAKE'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur-md text-[10px] font-mono text-zinc-400 border border-white/10">
                    {idx + 1} / {filteredShots.length}
                  </span>
                </div>

                {/* Center Play Icon Overlay when paused */}
                {!isPlaying && isShotActive && (
                  <div
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 z-20 cursor-pointer animate-in fade-in duration-150"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                      <Play size={26} className="ml-1 fill-white" />
                    </div>
                  </div>
                )}

                {/* Overlay Vignette Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent via-50% to-black/95 pointer-events-none z-10" />

                {/* Bottom Left: Instagram Reels Profile, Audio Track & Caption */}
                <div className="absolute bottom-5 left-4 right-16 z-20 space-y-2 text-left pointer-events-auto">
                  {/* Profile Row */}
                  <div className="flex items-center gap-2.5">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      className="w-9 h-9 rounded-full object-cover border border-white/30 shadow-md"
                    />
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-white tracking-wide">{PROFILE.name}</span>
                        <a
                          href={PROFILE.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-zinc-400 font-mono hover:text-white"
                        >
                          · Follow
                        </a>
                      </div>
                      <span className="text-[10px] text-[#e50914] font-mono font-medium">Colorist & Video Editor</span>
                    </div>
                  </div>

                  {/* Title & Caption */}
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-serif font-bold text-white tracking-wide">
                      {shot.title}
                    </h3>
                    <p className="text-xs text-zinc-200 font-sans line-clamp-2 leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-zinc-300">
                    {shot.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-zinc-300/80">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Audio Track marquee */}
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-300 pt-0.5">
                    <Music size={11} className="text-[#e50914] shrink-0" />
                    <span className="truncate">{shot.soundTrack}</span>
                  </div>
                </div>

                {/* Bottom Right: Instagram Action Buttons (Like, Repost, Comment, Share, Bookmark) */}
                <div className="absolute bottom-6 right-3 z-20 flex flex-col items-center gap-3.5 pointer-events-auto">
                  {/* Like Button */}
                  <button
                    onClick={() => handleToggleLike(shot.id)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none"
                    aria-label="Like video"
                  >
                    <div
                      className={`p-1.5 transition-transform active:scale-125 ${
                        shotLiked ? 'text-[#e50914]' : 'text-white hover:text-zinc-200'
                      }`}
                    >
                      <Heart size={25} className={shotLiked ? 'fill-[#e50914]' : 'fill-none'} />
                    </div>
                    <span className="text-[11px] font-mono text-white/90 font-medium drop-shadow">
                      {shotLikes}
                    </span>
                  </button>

                  {/* Repost / Remix */}
                  <button
                    onClick={() => handleToggleLike(shot.id)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none text-white hover:text-zinc-200"
                    title="Repost"
                  >
                    <div className="p-1.5 active:scale-110 transition-transform">
                      <Repeat size={23} />
                    </div>
                  </button>

                  {/* Comment Button */}
                  <button
                    onClick={() => setShowComments(!showComments)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none"
                    aria-label="Comments"
                  >
                    <div className="p-1.5 text-white hover:text-zinc-200 transition-transform active:scale-110">
                      <MessageCircle size={24} />
                    </div>
                    <span className="text-[11px] font-mono text-white/90 font-medium drop-shadow">
                      {shotComments.length + 15}
                    </span>
                  </button>

                  {/* Share */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                    }}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none text-white hover:text-zinc-200"
                    title="Share link"
                  >
                    <div className="p-1.5 active:scale-110 transition-transform">
                      <Share2 size={23} />
                    </div>
                  </button>

                  {/* Bookmark */}
                  <button
                    onClick={() => handleToggleSave(shot.id)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none"
                    aria-label="Save"
                  >
                    <div
                      className={`p-1.5 active:scale-110 transition-transform ${
                        shotSaved ? 'text-amber-400' : 'text-white hover:text-zinc-200'
                      }`}
                    >
                      <Bookmark size={23} className={shotSaved ? 'fill-amber-400' : 'fill-none'} />
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Indicator Bar at right edge */}
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5 pointer-events-none">
          {filteredShots.map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'h-5 bg-[#e50914]' : 'h-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Colorist Specs Drawer */}
        {showSpecs && (
          <div className="absolute inset-x-0 bottom-0 bg-[#0e0e0e]/95 backdrop-blur-2xl border-t border-white/15 rounded-t-2xl z-40 p-5 space-y-3 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Colorist Setup & Grading Details
              </span>
              <button onClick={() => setShowSpecs(false)} className="text-zinc-400 hover:text-white p-1">
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <span className="text-zinc-500 block text-[10px]">Camera Rig</span>
                <span className="text-white font-medium">{activeShot.camera}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">Lens Setup</span>
                <span className="text-white font-medium">{activeShot.lensSetup}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">Color Profile</span>
                <span className="text-[#e50914] font-medium">{activeShot.colorGrade}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">Location</span>
                <span className="text-white font-medium">{activeShot.location}</span>
              </div>
            </div>
          </div>
        )}

        {/* Comments Drawer */}
        {showComments && (
          <div className="absolute inset-x-0 bottom-0 max-h-[60%] bg-[#0e0e0e]/95 backdrop-blur-2xl border-t border-white/15 rounded-t-2xl z-40 p-4 flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Comments ({activeComments.length})
              </span>
              <button onClick={() => setShowComments(false)} className="text-zinc-400 hover:text-white p-1">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs text-zinc-300">
              {activeComments.map((c, i) => (
                <div key={i} className="p-2 rounded bg-white/5 border border-white/5">
                  <p className="font-sans">{c}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddComment} className="pt-2 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-black/60 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e50914]"
              />
              <button
                type="submit"
                className="p-1.5 rounded-full bg-[#e50914] text-white hover:bg-red-600 transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
