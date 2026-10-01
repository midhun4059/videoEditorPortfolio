import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Layers,
  Aperture,
  Sliders,
  Calendar,
  MapPin,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Eye,
  Info,
  Sparkles
} from 'lucide-react';
import { DynamicCapturedStill, INITIAL_CAPTURED_STILLS } from '../data/mediaUploadRegistry';

interface StillsGalleryViewProps {
  onClose: () => void;
  initialStillId?: string;
}

export const StillsGalleryView: React.FC<StillsGalleryViewProps> = ({
  onClose,
  initialStillId,
}) => {
  const [stills, setStills] = useState<DynamicCapturedStill[]>(INITIAL_CAPTURED_STILLS);
  const [selectedStill, setSelectedStill] = useState<DynamicCapturedStill>(() => {
    if (!initialStillId) return INITIAL_CAPTURED_STILLS[0];
    const found = INITIAL_CAPTURED_STILLS.find((s) => s.id === initialStillId);
    return found || INITIAL_CAPTURED_STILLS[0];
  });

  const [activeFilter, setActiveFilter] = useState<'all' | 'horizontal' | 'vertical'>('all');
  const [viewMode, setViewMode] = useState<'split' | 'fullscreen'>('split');

  const filteredStills = stills.filter((s) => {
    if (activeFilter === 'all') return true;
    return s.orientation === activeFilter;
  });

  const currentIndex = filteredStills.findIndex((s) => s.id === selectedStill.id);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedStill(filteredStills[currentIndex - 1]);
    } else {
      setSelectedStill(filteredStills[filteredStills.length - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredStills.length - 1) {
      setSelectedStill(filteredStills[currentIndex + 1]);
    } else {
      setSelectedStill(filteredStills[0]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070707] text-[#f0f0f0] flex flex-col overflow-hidden animate-in fade-in duration-200 select-none"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Exhibition Bar */}
      <header className="h-16 px-4 sm:px-8 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Portfolio</span>
          </button>

          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          <div>
            <h1 className="text-xs sm:text-sm font-serif font-bold text-white tracking-wider uppercase">
              Captured Stills Exhibition
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono hidden md:block">
              Curated Photography Archive · Camera & Lens Data
            </p>
          </div>
        </div>

        {/* Filters & View Switchers */}
        <div className="flex items-center gap-3">
          {/* Orientation Filter */}
          <div className="flex items-center gap-1 bg-[#141414] p-1 rounded-md border border-white/10 text-[11px] font-mono">
            {(['all', 'horizontal', 'vertical'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-2.5 py-1 rounded transition-colors uppercase ${
                  activeFilter === filter
                    ? 'bg-[#e50914] text-white font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter === 'all' ? 'All Stills' : filter === 'horizontal' ? '16:9 Landscape' : '9:16 Portrait'}
              </button>
            ))}
          </div>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setViewMode(viewMode === 'split' ? 'fullscreen' : 'split')}
            className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors hidden sm:block"
            title="Toggle Fullscreen View"
          >
            {viewMode === 'split' ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Master Still Canvas */}
        <div
          className={`relative bg-[#040404] flex items-center justify-center p-4 sm:p-8 overflow-hidden ${
            viewMode === 'fullscreen' ? 'lg:col-span-12' : 'lg:col-span-8'
          }`}
        >
          {/* Center Image */}
          <div className="relative max-w-full max-h-full flex items-center justify-center">
            <img
              src={selectedStill.imageUrl}
              alt={selectedStill.title}
              className={`max-w-full max-h-[75vh] object-contain rounded-md shadow-2xl transition-all duration-300 ${
                selectedStill.orientation === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
              }`}
            />

            {/* Technical Watermark */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-[#e50914] border border-white/10">
                {selectedStill.orientation === 'vertical' ? 'PORTRAIT 9:16' : 'LANDSCAPE 16:9'}
              </span>
              <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono text-zinc-300 border border-white/10">
                {selectedStill.filmProfile}
              </span>
            </div>
          </div>

          {/* Canvas Floating Prev / Next Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all active:scale-95"
            title="Previous Still (Left Arrow)"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all active:scale-95"
            title="Next Still (Right Arrow)"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Right: Curatorial & Technical Specs Panel (Hidden in full mode) */}
        {viewMode === 'split' && (
          <div className="lg:col-span-4 bg-[#0a0a0a] border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              {/* Category & Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="text-[#e50914] font-medium tracking-wide uppercase">
                    {selectedStill.category}
                  </span>
                  <span>{currentIndex + 1} of {filteredStills.length}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                  {selectedStill.title}
                </h2>

                <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-sans">
                  <MapPin size={13} className="text-[#e50914]" />
                  <span>{selectedStill.location}</span>
                </div>
              </div>

              {/* Caption narrative */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                  Frame Story
                </span>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  {selectedStill.caption}
                </p>
              </div>

              {/* Lens & Optical Details */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Optical & Exposure Recipe
                </span>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[10px] text-zinc-500 block">Lens System</span>
                    <span className="text-zinc-200 truncate block">{selectedStill.lens}</span>
                  </div>

                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[10px] text-zinc-500 block">Focal Length</span>
                    <span className="text-zinc-200">{selectedStill.focalLength}</span>
                  </div>

                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[10px] text-zinc-500 block">Aperture</span>
                    <span className="text-zinc-200">{selectedStill.aperture}</span>
                  </div>

                  <div className="p-2.5 rounded bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-[10px] text-zinc-500 block">Exposure / ISO</span>
                    <span className="text-zinc-200">{selectedStill.shutterSpeed} · {selectedStill.iso}</span>
                  </div>
                </div>
              </div>

              {/* Film Look Profile */}
              <div className="p-3 rounded-md bg-[#121212] border border-white/10 space-y-1 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Emulation Profile:</span>
                  <span className="text-[#e50914] font-medium">{selectedStill.filmProfile}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>File Reference:</span>
                  <span className="text-zinc-300">{selectedStill.filename}</span>
                </div>
              </div>
            </div>

            {/* Print & Licensing Information */}
            <div className="pt-6 border-t border-white/10">
              <div className="p-3 rounded bg-white/[0.02] border border-white/5 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-300 font-mono text-[11px]">
                  <Sparkles size={13} className="text-[#e50914]" />
                  <span>Cinematography & Fine-Art Prints</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                  Every still is color-timed directly in DaVinci Resolve Wide Gamut. Available for commercial licensing and fine-art prints.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Horizontal Filmstrip Carousel */}
      <footer className="h-24 bg-[#0a0a0a] border-t border-white/10 px-4 sm:px-8 flex items-center gap-3 overflow-x-auto z-20 shrink-0">
        {filteredStills.map((still) => {
          const isSelected = still.id === selectedStill.id;
          return (
            <button
              key={still.id}
              onClick={() => setSelectedStill(still)}
              className={`relative h-16 rounded overflow-hidden border shrink-0 transition-all ${
                isSelected
                  ? 'border-[#e50914] ring-2 ring-[#e50914]/50 scale-105'
                  : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
              } ${still.orientation === 'vertical' ? 'w-10' : 'w-24'}`}
              title={still.title}
            >
              <img
                src={still.imageUrl}
                alt={still.title}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </footer>
    </div>
  );
};
