// import React, { useState } from 'react';
// import { Camera, Maximize2, X, ChevronLeft, ChevronRight, Film, Sparkles } from 'lucide-react';
// import { CAPTURED_STILLS, CapturedStill } from '../data/projects';

// interface CapturedStillsSectionProps {
//   onOpenGalleryUI: (stillId?: string) => void;
// }

// export const CapturedStillsSection: React.FC<CapturedStillsSectionProps> = ({ onOpenGalleryUI }) => {
//   const [activeFilter, setActiveFilter] = useState<'all' | 'horizontal' | 'vertical'>('all');
//   const [selectedStill, setSelectedStill] = useState<CapturedStill | null>(null);

//   const filteredStills = CAPTURED_STILLS.filter((s) => {
//     if (activeFilter === 'all') return true;
//     return s.orientation === activeFilter;
//   });

//   const currentIndex = selectedStill
//     ? filteredStills.findIndex((s) => s.id === selectedStill.id)
//     : -1;

//   const handlePrev = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (currentIndex > 0) {
//       setSelectedStill(filteredStills[currentIndex - 1]);
//     } else {
//       setSelectedStill(filteredStills[filteredStills.length - 1]);
//     }
//   };

//   const handleNext = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (currentIndex < filteredStills.length - 1) {
//       setSelectedStill(filteredStills[currentIndex + 1]);
//     } else {
//       setSelectedStill(filteredStills[0]);
//     }
//   };

//   return (
//     <section id="captured-stills" className="py-14 sm:py-24 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
//       {/* Section Header */}
//       <div className="mb-10 sm:mb-14 space-y-3">
//         <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
//           <Camera size={14} />
//           <span>CINEMATOGRAPHY ARCHIVE · PRODUCTION STILLS</span>
//         </div>

//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
//           <div>
//             <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
//               Captured Stills
//             </h2>
//             <p className="text-xs sm:text-base text-zinc-400 mt-1.5 sm:mt-2 max-w-2xl font-sans">
//               High-resolution cinematography frames and captured stills harvested directly from raw shooting sessions—showcasing composition, lighting architecture, and film emulation across landscape and vertical formats.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
//             <button
//               onClick={() => onOpenGalleryUI()}
//               className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#e50914] text-white text-xs font-mono font-semibold hover:bg-red-600 transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)] active:scale-95"
//             >
//               <Camera size={14} />
//               <span>Open Exhibition Gallery UI (With Lens & Specs)</span>
//             </button>
//           </div>
//         </div>

//         {/* Orientation Filter Tabs */}
//         <div className="flex items-center gap-2 pt-2">
//           <span className="text-xs font-mono text-zinc-500 mr-2">Viewing Angle:</span>
//           {(
//             [
//               { id: 'all', label: `All Stills (${CAPTURED_STILLS.length})` },
//               { id: 'horizontal', label: '16:9 Landscape Stills' },
//               { id: 'vertical', label: '9:16 Portrait Stills' },
//             ] as const
//           ).map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveFilter(tab.id)}
//               className={`px-3 py-1 rounded-md text-xs font-mono transition-all ${
//                 activeFilter === tab.id
//                   ? 'bg-white text-black font-semibold'
//                   : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Gallery Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
//         {filteredStills.map((still) => {
//           const isVertical = still.orientation === 'vertical';

//           return (
//             <div
//               key={still.id}
//               onClick={() => setSelectedStill(still)}
//               className="group relative cursor-pointer select-none rounded-lg overflow-hidden bg-[#0d0d0d] border border-white/10 hover:border-[#e50914]/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(229,9,20,0.2)] focus:outline-none"
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' || e.key === ' ') {
//                   e.preventDefault();
//                   setSelectedStill(still);
//                 }
//               }}
//             >
//               {/* Frame with accurate aspect ratio */}
//               <div
//                 className={`relative w-full overflow-hidden bg-black ${
//                   isVertical ? 'aspect-[9/16]' : 'aspect-video'
//                 }`}
//               >
//                 <img
//                   src={still.image}
//                   alt={still.title}
//                   loading="lazy"
//                   className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//                 />

//                 {/* Scrim Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/40 pointer-events-none" />

//                 {/* Top Frame Badges */}
//                 <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between text-[11px] font-mono z-10">
//                   <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10 text-[10px]">
//                     {still.aspectRatio} · {still.number} / {still.total}
//                   </span>
//                   <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10 text-[10px]">
//                     <Film size={11} className="text-[#e50914]" />
//                     <span>{still.filmEmulation}</span>
//                   </span>
//                 </div>

//                 {/* Center Expand Icon Overlay */}
//                 <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
//                   <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#e50914] group-hover:scale-110 group-hover:border-transparent transition-all duration-300 shadow-2xl">
//                     <Maximize2 size={18} />
//                   </div>
//                 </div>

//                 {/* Bottom Info Bar inside image */}
//                 <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-10 space-y-1">
//                   <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
//                     <span className="text-[#e50914] text-[10px] uppercase font-semibold">{still.category}</span>
//                     <span className="text-[10px]">{still.focalLength} · {still.aperture}</span>
//                   </div>
//                   <h3 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-[#e50914] transition-colors line-clamp-1">
//                     {still.title}
//                   </h3>
//                   <p className="text-[11px] text-zinc-400 font-sans line-clamp-1">
//                     {still.location}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Fullscreen Still Inspection Lightbox */}
//       {selectedStill && (
//         <div
//           className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-200"
//           onClick={() => setSelectedStill(null)}
//           role="dialog"
//           aria-modal="true"
//         >
//           {/* Close button */}
//           <button
//             onClick={() => setSelectedStill(null)}
//             className="absolute top-5 right-5 z-40 p-2.5 rounded-full bg-black/70 text-zinc-300 hover:text-white border border-white/10 hover:bg-[#e50914] transition-colors"
//             aria-label="Close image viewer"
//           >
//             <X size={20} />
//           </button>

//           {/* Navigation Arrows */}
//           <button
//             onClick={handlePrev}
//             className="absolute left-4 z-40 p-3 rounded-full bg-black/60 text-white border border-white/10 hover:bg-[#e50914] transition-all hover:scale-110 hidden sm:flex items-center justify-center"
//             aria-label="Previous still"
//           >
//             <ChevronLeft size={24} />
//           </button>

//           <button
//             onClick={handleNext}
//             className="absolute right-4 z-40 p-3 rounded-full bg-black/60 text-white border border-white/10 hover:bg-[#e50914] transition-all hover:scale-110 hidden sm:flex items-center justify-center"
//             aria-label="Next still"
//           >
//             <ChevronRight size={24} />
//           </button>

//           {/* Lightbox Content Container */}
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="relative max-w-5xl w-full bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
//           >
//             {/* Image Preview Canvas */}
//             <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] max-h-[68vh] overflow-hidden p-2 sm:p-4">
//               <img
//                 src={selectedStill.image}
//                 alt={selectedStill.title}
//                 className="max-w-full max-h-[62vh] object-contain rounded"
//               />
//             </div>

//             {/* Bottom Details Strip */}
//             <div className="p-4 sm:p-6 bg-[#0e0e0e] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//               <div className="space-y-1">
//                 <div className="flex items-center gap-2 text-[11px] font-mono text-[#e50914]">
//                   <span>{selectedStill.category}</span>
//                   <span className="text-zinc-600">·</span>
//                   <span className="text-zinc-400">{selectedStill.filmEmulation}</span>
//                   <span className="text-zinc-600">·</span>
//                   <span className="text-zinc-400">{selectedStill.aspectRatio}</span>
//                 </div>
//                 <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
//                   {selectedStill.title}
//                 </h3>
//                 <p className="text-xs text-zinc-400 font-sans max-w-xl">
//                   {selectedStill.description}
//                 </p>
//               </div>

//               <div className="flex flex-col sm:items-end gap-1.5 shrink-0 font-mono text-xs text-zinc-400">
//                 <span className="text-white font-semibold">{selectedStill.location}</span>
//                 <span className="text-[11px] text-zinc-500">
//                   {selectedStill.camera} · {selectedStill.focalLength} · {selectedStill.aperture}
//                 </span>
//                 <button
//                   onClick={() => {
//                     setSelectedStill(null);
//                     onOpenGalleryUI(selectedStill.id);
//                   }}
//                   className="mt-1 text-[11px] text-[#e50914] hover:underline flex items-center gap-1"
//                 >
//                   <Sparkles size={11} />
//                   <span>View in Full Exhibition UI →</span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };
