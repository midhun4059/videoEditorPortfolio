import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Volume2,
  VolumeX,
  Play,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Music,
  Send,
  X,
  Repeat
} from 'lucide-react';
import { PORTRAIT_PROJECTS, Project, PROFILE } from '../data/projects';

interface VerticalReelsFeedModalProps {
  initialProjectId?: string;
  onClose: () => void;
}

export const VerticalReelsFeedModal: React.FC<VerticalReelsFeedModalProps> = ({
  initialProjectId,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (!initialProjectId) return 0;
    const found = PORTRAIT_PROJECTS.findIndex((p) => p.id === initialProjectId);
    return found !== -1 ? found : 0;
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [likesState, setLikesState] = useState<{ [id: string]: { liked: boolean; count: number } }>({
    'reel-01': { liked: true, count: 146 },
    'reel-02': { liked: false, count: 320 },
    'reel-03': { liked: true, count: 840 },
    'reel-04': { liked: false, count: 195 },
    'reel-05': { liked: false, count: 412 },
  });
  const [savedState, setSavedState] = useState<{ [id: string]: boolean }>({
    'reel-01': false,
    'reel-02': true,
  });
  const [showComments, setShowComments] = useState(false);
  const [commentsList, setCommentsList] = useState<{ [id: string]: string[] }>({
    'reel-01': ['The white transition edit is so clean!!', 'Great beat sync and rhythm', 'What software did you use for this?'],
    'reel-02': ['Those food sizzling sounds are crazy', 'Amazing color grade on the flame', '10/10 retention cut'],
    'reel-03': ['Exhaust note audio mix is insane', 'Twilight grading is super cinematic 🔥'],
    'reel-04': ['Backwater tranquility at its best 🌧️', 'Color separation is unreal'],
    'reel-05': ['Coffee steam capture is perfection', 'Pacing is so snappy'],
  });
  const [newComment, setNewComment] = useState('');

  const videoRefs = useRef<{ [id: string]: HTMLVideoElement | null }>({});
  const touchStartY = useRef(0);
  const touchCurrentY = useRef(0);

  const activeReel: Project = PORTRAIT_PROJECTS[currentIndex] || PORTRAIT_PROJECTS[0];

  // Play only active reel video, pause and reset all others
  useEffect(() => {
    PORTRAIT_PROJECTS.forEach((p, idx) => {
      const vid = videoRefs.current[p.id];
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
  }, [currentIndex, isPlaying]);

  const handleNext = useCallback(() => {
    if (currentIndex < PORTRAIT_PROJECTS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0); // Loop back to top
    }
  }, [currentIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(PORTRAIT_PROJECTS.length - 1); // Loop to bottom
    }
  }, [currentIndex]);

  // Touch Drag & Swipe Support with real-time translation physics
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchCurrentY.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchCurrentY.current = e.touches[0].clientY;
    const delta = touchCurrentY.current - touchStartY.current;
    // Apply slight resistance at boundaries
    if ((currentIndex === 0 && delta > 0) || (currentIndex === PORTRAIT_PROJECTS.length - 1 && delta < 0)) {
      setDragOffset(delta * 0.35);
    } else {
      setDragOffset(delta);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    const diff = touchCurrentY.current - touchStartY.current;
    if (diff < -65) {
      // Swiped UP -> Next Reel
      handleNext();
    } else if (diff > 65) {
      // Swiped DOWN -> Previous Reel
      handlePrev();
    }
    setDragOffset(0);
    touchStartY.current = 0;
    touchCurrentY.current = 0;
  };

  // Wheel swipe support with debounce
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
    const vid = videoRefs.current[activeReel.id];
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
    PORTRAIT_PROJECTS.forEach((p) => {
      const vid = videoRefs.current[p.id];
      if (vid) vid.muted = next;
    });
  };

  const handleToggleLike = (id: string) => {
    setLikesState((prev) => {
      const current = prev[id] || { liked: false, count: 120 };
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
      [activeReel.id]: [...(prev[activeReel.id] || []), newComment.trim()]
    }));
    setNewComment('');
  };

  const isLiked = likesState[activeReel.id]?.liked || false;
  const currentLikes = likesState[activeReel.id]?.count ?? 146;
  const isSaved = savedState[activeReel.id] || false;
  const activeComments = commentsList[activeReel.id] || [];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-0 sm:p-4 select-none animate-in fade-in duration-200"
      onWheel={handleWheel}
      role="dialog"
      aria-modal="true"
    >
      {/* Top Header / Back button */}
      <div className="absolute top-0 inset-x-0 h-16 z-40 bg-gradient-to-b from-black/85 via-black/40 to-transparent flex items-center justify-between px-4 sm:px-6 pointer-events-auto">
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 text-white/90 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Back to portfolio"
        >
          <ChevronLeft size={24} />
          <span className="text-xs font-mono tracking-wider uppercase hidden sm:inline">Portfolio</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-white/90 border border-white/15">
            Reel {currentIndex + 1} / {PORTRAIT_PROJECTS.length}
          </span>
        </div>

        <button
          onClick={toggleMute}
          className="p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/15 hover:bg-black/80 transition-colors"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>

      {/* Desktop Floating Next / Prev Navigation Buttons */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute right-8 sm:right-16 z-40 pointer-events-auto">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-black/70 hover:bg-[#e50914] text-white border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl"
          title="Previous Reel (Scroll Up)"
        >
          <ChevronUp size={22} />
        </button>
        <span className="text-[11px] font-mono text-zinc-400">
          {currentIndex + 1} / {PORTRAIT_PROJECTS.length}
        </span>
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-black/70 hover:bg-[#e50914] text-white border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-xl"
          title="Next Reel (Scroll Down)"
        >
          <ChevronDown size={22} />
        </button>
      </div>

      {/* Main Reels Center Column Container (Smartphone viewport) */}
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
          {PORTRAIT_PROJECTS.map((reel, idx) => {
            const isReelActive = idx === currentIndex;
            const reelLiked = likesState[reel.id]?.liked || false;
            const reelLikes = likesState[reel.id]?.count ?? 150;
            const reelSaved = savedState[reel.id] || false;
            const reelComments = commentsList[reel.id] || [];

            return (
              <div
                key={reel.id}
                className="w-full h-full relative flex items-center justify-center bg-black overflow-hidden select-none"
              >
                {/* Reel Video Player */}
                <video
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  src={reel.video}
                  poster={reel.poster}
                  loop
                  playsInline
                  muted={isMuted}
                  onClick={togglePlay}
                  className="w-full h-full object-cover cursor-pointer"
                />

                {/* Center Play Icon Overlay when paused */}
                {!isPlaying && isReelActive && (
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

                {/* Bottom Left: Instagram Profile, Audio Track & Caption */}
                <div className="absolute bottom-5 left-4 right-16 z-20 space-y-2 text-left pointer-events-auto">
                  {/* Creator Profile */}
                  <div className="flex items-center gap-2.5">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      className="w-9 h-9 rounded-full object-cover border border-white/40 shadow-lg"
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white tracking-wide">me_thuun</span>
                      <a
                        href={PROFILE.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-0.5 rounded text-[10px] font-semibold text-white border border-white/30 hover:border-white transition-colors"
                      >
                        Follow
                      </a>
                    </div>
                  </div>

                  {/* Audio Track marquee with note icon */}
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-300">
                    <Music size={11} className="text-[#e50914] shrink-0" />
                    <span className="truncate">me_thuun · Original Sound Foley</span>
                  </div>

                  {/* Title & Caption */}
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-serif font-bold text-white tracking-wide">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-white/95 font-sans leading-relaxed drop-shadow line-clamp-2">
                      {reel.tagline || reel.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Right: Instagram Reel Action Buttons (Like, Repost, Comment, Share, Bookmark) */}
                <div className="absolute bottom-6 right-3 z-20 flex flex-col items-center gap-3.5 pointer-events-auto">
                  {/* Like Button */}
                  <button
                    onClick={() => handleToggleLike(reel.id)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none"
                    aria-label="Like"
                  >
                    <div
                      className={`p-1.5 transition-transform active:scale-125 ${
                        reelLiked ? 'text-[#e50914]' : 'text-white'
                      }`}
                    >
                      <Heart size={26} className={reelLiked ? 'fill-[#e50914]' : 'fill-none'} />
                    </div>
                    <span className="text-[11px] font-mono text-white drop-shadow font-medium">
                      {reelLikes}
                    </span>
                  </button>

                  {/* Repost / Remix Button */}
                  <button
                    onClick={() => handleToggleLike(reel.id)}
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
                    className="flex flex-col items-center gap-0.5 group focus:outline-none text-white hover:text-zinc-200"
                    aria-label="Comments"
                  >
                    <div className="p-1.5 active:scale-110 transition-transform">
                      <MessageCircle size={24} />
                    </div>
                    <span className="text-[11px] font-mono text-white drop-shadow font-medium">
                      {reelComments.length + 12}
                    </span>
                  </button>

                  {/* Share / WhatsApp Button */}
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

                  {/* Bookmark / Save Button */}
                  <button
                    onClick={() => handleToggleSave(reel.id)}
                    className="flex flex-col items-center gap-0.5 group focus:outline-none"
                    aria-label="Bookmark"
                  >
                    <div
                      className={`p-1.5 active:scale-110 transition-transform ${
                        reelSaved ? 'text-amber-400' : 'text-white'
                      }`}
                    >
                      <Bookmark size={23} className={reelSaved ? 'fill-amber-400' : 'fill-none'} />
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Indicator Bar at right */}
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5 pointer-events-none">
          {PORTRAIT_PROJECTS.map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'h-5 bg-[#e50914]' : 'h-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Comments Drawer Overlay */}
        {showComments && (
          <div className="absolute inset-x-0 bottom-0 max-h-[60%] bg-[#0e0e0e]/95 backdrop-blur-2xl border-t border-white/15 rounded-t-2xl z-40 p-4 flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Comments ({activeComments.length})
              </span>
              <button
                onClick={() => setShowComments(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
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
