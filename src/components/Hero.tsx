import React, { useState, useRef, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import { LANDSCAPE_PROJECTS, Project } from '../data/projects';

interface HeroProps {
  onWatchShowreel: (project: Project) => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onWatchShowreel,
  onExploreWork,
}) => {
const [activeIndex, setActiveIndex] = useState(0);
const [isMuted, setIsMuted] = useState(false);
const [isHovered, setIsHovered] = useState(false);
const [isVideoPlaying, setIsVideoPlaying] = useState(false);
const [progress, setProgress] = useState(0);
const [showThumbnail, setShowThumbnail] = useState(true);
const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
const timerRef = useRef<number | null>(null);
const hoverTimerRef = useRef<number | null>(null);

const isHoveredRef = useRef(false);

  const activeProject = LANDSCAPE_PROJECTS[activeIndex];

  /*
   * ---------------------------------------------------------
   * AUTO ADVANCE BANNER
   * ---------------------------------------------------------
   * Each banner stays visible for 15 seconds.
   */
  useEffect(() => {
    setProgress(0);

    const startTime = Date.now();
    const duration = 15000;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;

      const currentPct = Math.min(
        (elapsed / duration) * 100,
        100
      );

      setProgress(currentPct);

      if (elapsed >= duration) {
        clearInterval(interval);

        setActiveIndex(
          (prev) =>
            (prev + 1) % LANDSCAPE_PROJECTS.length
        );
      }
    }, 50);

    timerRef.current = interval;

    return () => {
      clearInterval(interval);
    };
  }, [activeIndex]);

  /*
   * ---------------------------------------------------------
   * VIDEO SYNCHRONIZATION
   * ---------------------------------------------------------
   */
/*
 * ---------------------------------------------------------
 * VIDEO SYNCHRONIZATION
 * ---------------------------------------------------------
 * Video NEVER starts immediately when banner changes.
 * It waits for the 2-second hover timer.
 */
/*
 * ---------------------------------------------------------
 * VIDEO SYNCHRONIZATION
 * ---------------------------------------------------------
 * Every banner starts with its thumbnail visible.
 * Video only plays after the 2-second hover delay.
 */
useEffect(() => {
  // Cancel any existing hover timer
  if (hoverTimerRef.current) {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
  }

  // Pause and reset all inactive videos
  videoRefs.current.forEach((video, index) => {
    if (video && index !== activeIndex) {
      video.pause();
      video.currentTime = 0;
    }
  });

  const currentVideo = videoRefs.current[activeIndex];

  // New banner starts with thumbnail
  setIsVideoPlaying(false);
  setShowThumbnail(true);

  if (!currentVideo) return;

  // Reset active video
  currentVideo.pause();
  currentVideo.currentTime = 0;
  currentVideo.muted = isMuted;

  // Cleanup when banner changes
  return () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };
}, [activeIndex]);

/*
 * ---------------------------------------------------------
 * MOUSE ENTER
 * ---------------------------------------------------------
 * Thumbnail stays visible for 2 seconds.
 * Then video starts and thumbnail fades away.
 */
const handleMouseEnter = () => {
  setIsHovered(true);
  isHoveredRef.current = true;

  setShowThumbnail(true);

  if (hoverTimerRef.current) {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
  }

  hoverTimerRef.current = window.setTimeout(() => {
    const currentVideo = videoRefs.current[activeIndex];

    if (!currentVideo || !isHoveredRef.current) return;

    const playVideo = () => {
      if (!isHoveredRef.current) return;

      currentVideo.muted = false;

      currentVideo
        .play()
        .then(() => {
          setIsVideoPlaying(true);

          requestAnimationFrame(() => {
            setShowThumbnail(false);
          });
        })
        .catch((error) => {
          console.error('Video playback failed:', error);

          setIsVideoPlaying(false);
          setShowThumbnail(true);
        });
    };

    if (currentVideo.readyState >= 3) {
      playVideo();
    } else {
      currentVideo.addEventListener(
        'canplay',
        playVideo,
        { once: true }
      );
    }
  }, 1000);
};
  /*
   * ---------------------------------------------------------
   * MOUSE LEAVE
   * ---------------------------------------------------------
   */
/*
 * ---------------------------------------------------------
 * MOUSE LEAVE
 * ---------------------------------------------------------
 */
/*
 * ---------------------------------------------------------
 * MOUSE LEAVE
 * ---------------------------------------------------------
 * Video pauses and thumbnail smoothly returns.
 */
const handleMouseLeave = () => {
  setIsHovered(false);
  isHoveredRef.current = false;

  if (hoverTimerRef.current) {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
  }

  const currentVideo = videoRefs.current[activeIndex];

  if (currentVideo) {
    currentVideo.pause();
  }

  setIsVideoPlaying(false);

  requestAnimationFrame(() => {
    setShowThumbnail(true);
  });
};
/*
 * ---------------------------------------------------------
 * PLAY / PAUSE
 * ---------------------------------------------------------
 */
/*
 * ---------------------------------------------------------
 * PLAY / PAUSE
 * ---------------------------------------------------------
 */
 
const togglePlayPause = () => {
  const currentVideo = videoRefs.current[activeIndex];

  if (!currentVideo) return;

  if (hoverTimerRef.current) {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
  }

  if (currentVideo.paused) {
    currentVideo.muted = isMuted;

    currentVideo
      .play()
      .then(() => {
        setIsVideoPlaying(true);

        requestAnimationFrame(() => {
          setShowThumbnail(false);
        });
      })
      .catch((error) => {
        console.log('Video playback failed:', error);
        setIsVideoPlaying(false);
        setShowThumbnail(true);
      });
  } else {
    currentVideo.pause();
    setIsVideoPlaying(false);

    requestAnimationFrame(() => {
      setShowThumbnail(true);
    });
  }
};
  /*
   * ---------------------------------------------------------
   * MUTE / UNMUTE
   * ---------------------------------------------------------
   */
const toggleMute = () => {
  const currentVideo = videoRefs.current[activeIndex];

  if (!currentVideo) return;

  const newMutedState = !isMuted;

  currentVideo.muted = newMutedState;
  setIsMuted(newMutedState);
};

  /*
   * ---------------------------------------------------------
   * MANUAL BANNER SELECTION
   * ---------------------------------------------------------
   */
  const handleSelectBanner = (idx: number) => {
    setProgress(0);
    setActiveIndex(idx);
  };

  return (
    <section
      id="hero"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    className="
  group
  relative
  w-full
  aspect-[4/5]
        sm:aspect-video
        min-h-[520px]
        sm:min-h-[580px]
        lg:min-h-[680px]
        max-h-[90vh]
        bg-[#050505]
        overflow-hidden
        select-none
      "
      aria-label="Featured video showcase"
    >

      {/* =====================================================
          BACKGROUND VIDEO 01
      ===================================================== */}

       {/* =====================================================
    BACKGROUND VIDEOS
    Dynamically renders every landscape project
===================================================== */}

{/* =====================================================
    BACKGROUND VIDEOS + CINEMATIC THUMBNAIL
===================================================== */}

{LANDSCAPE_PROJECTS.map((project, index) => {
  const isActive = activeIndex === index;

  return (
    <React.Fragment key={project.id}>

<video
  ref={(el) => {
    videoRefs.current[index] = el;
  }}
  src={project.video}
  playsInline
  preload={isActive ? 'auto' : 'metadata'}
  muted={isMuted}
  className={`
    absolute inset-0 w-full h-full object-cover
    transition-all duration-1000
    ease-[cubic-bezier(0.22,1,0.36,1)]
    ${
      isActive
        ? 'opacity-100 scale-100 z-10'
        : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
    }
  `}
/>

      {/* THUMBNAIL */}
      {isActive && (
        <img
          src={project.poster}
          alt={`${project.title} thumbnail`}
          draggable={false}
          className={`
            absolute
            inset-0
            w-full
            h-full
            object-cover

            z-[15]

            pointer-events-none

            transition-all
            duration-1000
            ease-[cubic-bezier(0.22,1,0.36,1)]

            ${
              showThumbnail
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-[1.015]'
            }
          `}
        />
      )}

    </React.Fragment>
  );
})}
      {/* =====================================================
          NETFLIX-STYLE DARK GRADIENTS
      ===================================================== */}

      {/* Bottom dark fade */}
      <div
        className="
          absolute
          inset-0
          z-20
          pointer-events-none
          bg-gradient-to-t
          from-[#050505]
          via-[#050505]/55
          to-transparent
        "
      />

      {/* Left dark fade */}
      <div
        className="
          absolute
          inset-0
          z-20
          pointer-events-none
          bg-gradient-to-r
          from-[#050505]/95
          via-[#050505]/55
          via-45%
          to-transparent
        "
      />

      {/* Top subtle fade */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          h-32
          z-20
          pointer-events-none
          bg-gradient-to-b
          from-black/50
          to-transparent
        "
      />

      {/* =====================================================
          MUTE BUTTON
          Only visible while video is playing
      ===================================================== */}

   {/* =====================================================
    VIDEO CONTROLS
    Netflix-style glass control group
===================================================== */}

<div
  className="
    absolute
    top-6
    right-6
    sm:top-8
    sm:right-8
    lg:top-10
    lg:right-12

    z-40

    flex
    items-center
    gap-2

    transition-all
    duration-300

    opacity-0
    group-hover:opacity-100
  "
>
  {/* PLAY / PAUSE */}

  <button
    onClick={(e) => {
      e.stopPropagation();
      togglePlayPause();
    }}
    className="
      w-10
      h-10
      sm:w-11
      sm:h-11

      flex
      items-center
      justify-center

      rounded-full

      bg-black/55
      backdrop-blur-xl

      border
      border-white/20

      text-white

      shadow-[0_8px_30px_rgba(0,0,0,0.35)]

      hover:bg-white
      hover:text-black

      hover:border-white/60

      hover:scale-105

      active:scale-95

      transition-all
      duration-200

      focus:outline-none
    "
    aria-label={
      isVideoPlaying
        ? 'Pause video'
        : 'Play video'
    }
    title={
      isVideoPlaying
        ? 'Pause'
        : 'Play'
    }
  >
    {isVideoPlaying ? (
      <Pause
        size={17}
        strokeWidth={2}
      />
    ) : (
      <Play
        size={17}
        strokeWidth={2}
        className="ml-[2px]"
      />
    )}
  </button>


  {/* MUTE / UNMUTE */}

  <button
    onClick={(e) => {
      e.stopPropagation();
      toggleMute();
    }}
    className="
      w-10
      h-10
      sm:w-11
      sm:h-11

      flex
      items-center
      justify-center

      rounded-full

      bg-black/55
      backdrop-blur-xl

      border
      border-white/20

      text-white

      shadow-[0_8px_30px_rgba(0,0,0,0.35)]

      hover:bg-white
      hover:text-black

      hover:border-white/60

      hover:scale-105

      active:scale-95

      transition-all
      duration-200

      focus:outline-none
    "
    aria-label={
      isMuted
        ? 'Unmute video'
        : 'Mute video'
    }
    title={
      isMuted
        ? 'Unmute'
        : 'Mute'
    }
  >
    {isMuted ? (
      <VolumeX
        size={17}
        strokeWidth={2}
      />
    ) : (
      <Volume2
        size={17}
        strokeWidth={2}
      />
    )}
  </button>
</div>
      {/* =====================================================
          MAIN NETFLIX-STYLE CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-30
          h-full
          max-w-7xl
          mx-auto
          px-5
          sm:px-10
          lg:px-16

          flex
          flex-col
          justify-end

          pb-14
          sm:pb-16
          lg:pb-20
        "
      >
        <div
          className="
            max-w-xl
            sm:max-w-2xl

            space-y-3
            sm:space-y-4
          "
        >

          {/* =================================================
              CATEGORY
          ================================================= */}

          <div
            className="
              flex
              items-center
              gap-2.5

              animate-in
              fade-in
              slide-in-from-left-3
              duration-500
            "
          >
            <span
              className="
                w-1.5
                h-1.5
                rounded-full
                bg-[#e50914]
                shadow-[0_0_8px_#e50914]
              "
            />

            <span
              className="
                text-[9px]
                sm:text-[10px]
                lg:text-[11px]

                font-semibold
                tracking-[0.22em]

                uppercase
                text-zinc-300
              "
            >
              VIDEO EDITOR · CINEMATIC
            </span>
          </div>

          {/* =================================================
              TITLE
          ================================================= */}

          <div className="space-y-1">

            <h1
              className="
                text-3xl
                sm:text-4xl
                lg:text-5xl

                font-serif
                font-bold

                tracking-tight
                leading-[0.95]

                text-white
                drop-shadow-lg
              "
            >
              MIDHUN R
            </h1>

            <p
              className="
                text-sm
                sm:text-base
                lg:text-lg

                font-serif
                italic

                text-zinc-300

                leading-relaxed
              "
            >
              {activeProject.tagline ||
                'Stories That Feel Real'}
            </p>

          </div>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <p
            className="
              text-[11px]
              sm:text-xs
              lg:text-sm

              text-zinc-300

              leading-relaxed

              max-w-lg

              drop-shadow

              line-clamp-2
            "
          >
            Cinematic edits. Sharp pacing.
            Stories that stay with you.
          </p>

          {/* =================================================
              ACTION BUTTONS
          ================================================= */}

          <div
            className="
              flex
              items-center
              gap-2.5
              sm:gap-3

              pt-1
            "
          >

            {/* Watch Showreel */}

            <button
              onClick={() =>
                onWatchShowreel(activeProject)
              }
              className="
                group

                flex
                items-center
                gap-2

                px-4
                sm:px-5

                py-2
                sm:py-2.5

                rounded-sm

                bg-white
                text-black

                font-semibold

                text-[11px]
                sm:text-xs

                hover:bg-zinc-200

                transition-all

                shadow-xl

                focus:outline-none
              "
            >
              <span
                className="
                  text-sm
                  leading-none
                "
              >
                ▶
              </span>

              <span>
                Watch Showreel
              </span>
            </button>

            {/* View Work */}

            <button
              onClick={onExploreWork}
              className="
                flex
                items-center
                gap-1.5

                px-4
                sm:px-5

                py-2
                sm:py-2.5

                rounded-sm

                bg-zinc-800/85
                hover:bg-zinc-700

                text-white

                font-medium

                text-[11px]
                sm:text-xs

                backdrop-blur-sm

                transition-all

                focus:outline-none
              "
            >
              <span>
                View My Work
              </span>

              <ChevronRight
                size={13}
                className="text-zinc-300"
              />
            </button>

          </div>

          {/* =================================================
              SMALL META INFORMATION
          ================================================= */}

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2

              pt-1

              text-[9px]
              sm:text-[10px]

              text-zinc-400
            "
          >
            <span className="text-zinc-200">
              3+ Years Experience
            </span>

            <span className="text-zinc-600">
              •
            </span>

            <span>
              Reels
            </span>

            <span className="text-zinc-600">
              •
            </span>

            <span>
              Cinematic
            </span>

            <span className="text-zinc-600">
              •
            </span>

            <span className="text-[#e50914]">
              {activeProject.category}
            </span>
          </div>

        </div>
      </div>

      {/* =====================================================
          BOTTOM BANNER INDICATOR
      ===================================================== */}

      <div
        className="
          absolute
          left-5
          sm:left-10
          lg:left-16

          bottom-5
          sm:bottom-7
          lg:bottom-8

          z-40

          flex
          items-center
          gap-2
        "
      >

        {LANDSCAPE_PROJECTS.map(
          (proj, idx) => {
            const isActive =
              activeIndex === idx;

            return (
              <button
                key={proj.id}
                onClick={() =>
                  handleSelectBanner(idx)
                }
                className="
                  group
                  flex
                  items-center
                  gap-2

                  focus:outline-none
                "
                aria-label={`Switch to ${proj.title}`}
              >

                <span
                  className={`
                    text-[9px]
                    sm:text-[10px]

                    font-mono

                    transition-colors

                    ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }
                  `}
                >
                  {proj.number}
                </span>

                <span
                  className="
                    relative

                    w-7
                    sm:w-10

                    h-[2px]

                    bg-white/20

                    overflow-hidden
                  "
                >
                  {isActive && (
                    <span
                      className="
                        absolute
                        inset-y-0
                        left-0

                        bg-[#e50914]

                        transition-all
                        duration-100
                      "
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  )}
                </span>

              </button>
            );
          }
        )}

      </div>

    </section>
  );
};