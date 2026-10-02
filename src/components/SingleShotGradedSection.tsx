// import React, { useState, useRef, useEffect } from 'react';
// import { Play, Pause, Volume2, VolumeX, Sliders, Eye, Sparkles, Check, Film, Smartphone } from 'lucide-react';
// import { GRADED_SHOTS, GradedShot } from '../data/projects';

// interface SingleShotGradedSectionProps {
//   onOpenReelsUI: (shotId?: string) => void;
// }

// export const SingleShotGradedSection: React.FC<SingleShotGradedSectionProps> = ({ onOpenReelsUI }) => {
//   const [activeFilter, setActiveFilter] = useState<'all' | 'horizontal' | 'vertical'>('all');
//   const [selectedShotId, setSelectedShotId] = useState<string>(GRADED_SHOTS[0].id);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [isMuted, setIsMuted] = useState(true);
//   const [isGraded, setIsGraded] = useState(true); // Toggle to simulate Log vs Graded view
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const filteredShots = GRADED_SHOTS.filter((s) => {
//     if (activeFilter === 'all') return true;
//     return s.orientation === activeFilter;
//   });

//   const activeShot: GradedShot =
//     filteredShots.find((s) => s.id === selectedShotId) ||
//     filteredShots[0] ||
//     GRADED_SHOTS[0];

//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.currentTime = 0;
//       if (isPlaying) {
//         videoRef.current.play().catch(() => setIsPlaying(false));
//       }
//     }
//   }, [activeShot.id]);

//   const handleTogglePlay = () => {
//     if (!videoRef.current) return;
//     if (isPlaying) {
//       videoRef.current.pause();
//       setIsPlaying(false);
//     } else {
//       videoRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
//     }
//   };

//   const handleToggleMute = () => {
//     if (!videoRef.current) return;
//     const nextMuted = !isMuted;
//     videoRef.current.muted = nextMuted;
//     setIsMuted(nextMuted);
//   };

//   return (
//     <section id="single-shots" className="py-14 sm:py-24 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto scroll-mt-20">
//       {/* Header */}
//       <div className="mb-10 sm:mb-14 space-y-3">
//         <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest text-[#e50914] uppercase">
//           <Sliders size={14} />
//           <span>UNCUT CINEMATOGRAPHY · COLOR GRADING WORK</span>
//         </div>

//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
//           <div>
//             <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
//               Single-Shot Graded Takes
//             </h2>
//             <p className="text-xs sm:text-base text-zinc-400 mt-1.5 sm:mt-2 max-w-2xl font-sans">
//               Continuous unedited footage presented raw without editorial cuts or speed ramps—highlighting colorist expertise, dynamic range preservation, film curve emulations, and natural lighting across horizontal and vertical angles.
//             </p>
//           </div>

//           {/* Action Island: Launch Reels Feed & Log / Grade Switcher */}
//           <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
//             <button
//               onClick={() => onOpenReelsUI(activeShot.id)}
//               className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#e50914] text-white text-xs font-mono font-semibold hover:bg-red-600 transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)] active:scale-95"
//             >
//               <Smartphone size={14} />
//               <span>Open Instagram Reels Experience</span>
//             </button>

//             {/* Log vs Grade Switcher */}
//             <div className="flex items-center gap-1.5 bg-[#121212] p-1 rounded-md border border-white/10">
//               <button
//                 onClick={() => setIsGraded(false)}
//                 className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
//                   !isGraded ? 'bg-white/15 text-white font-semibold' : 'text-zinc-400 hover:text-white'
//                 }`}
//               >
//                 Flat Log
//               </button>
//               <button
//                 onClick={() => setIsGraded(true)}
//                 className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono transition-colors ${
//                   isGraded ? 'bg-white/20 text-white font-semibold' : 'text-zinc-400 hover:text-white'
//                 }`}
//               >
//                 <Sparkles size={12} className="text-[#e50914]" />
//                 <span>Finished Grade</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Orientation Filter Tabs */}
//         <div className="flex items-center gap-2 pt-2">
//           <span className="text-xs font-mono text-zinc-500 mr-2">Viewing Angle:</span>
//           {(
//             [
//               { id: 'all', label: 'All Takes (5)' },
//               { id: 'horizontal', label: '16:9 Landscape' },
//               { id: 'vertical', label: '9:16 Vertical Reel' },
//             ] as const
//           ).map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => {
//                 setActiveFilter(tab.id);
//                 const firstMatch = GRADED_SHOTS.find(
//                   (s) => tab.id === 'all' || s.orientation === tab.id
//                 );
//                 if (firstMatch) setSelectedShotId(firstMatch.id);
//               }}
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

//       {/* Main Single-Shot Theater & Details */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
//         {/* Video Player & Selector */}
//         <div className="lg:col-span-8 space-y-4">
//           {/* Adaptive Video Container */}
//           <div className="relative w-full rounded-lg overflow-hidden bg-black border border-white/10 shadow-2xl flex items-center justify-center min-h-[380px] sm:min-h-[460px] max-h-[640px]">
//             <div
//               className={`relative transition-all duration-300 w-full flex items-center justify-center ${
//                 activeShot.orientation === 'vertical'
//                   ? 'max-w-xs sm:max-w-sm aspect-[9/16] my-4'
//                   : 'aspect-video'
//               }`}
//             >
//               <video
//                 ref={videoRef}
//                 src={activeShot.video}
//                 poster={activeShot.poster}
//                 autoPlay
//                 muted={isMuted}
//                 loop
//                 playsInline
//                 className={`w-full h-full object-cover transition-all duration-700 ${
//                   activeShot.orientation === 'vertical' ? 'rounded-lg border border-white/20' : ''
//                 } ${
//                   !isGraded ? 'saturate-40 contrast-75 brightness-110 sepia-15' : 'saturate-100 contrast-100'
//                 }`}
//               />

//               {/* Center Play indicator overlay when paused */}
//               {!isPlaying && (
//                 <div
//                   onClick={handleTogglePlay}
//                   className="absolute inset-0 flex items-center justify-center bg-black/40 z-20 cursor-pointer"
//                 >
//                   <div className="w-14 h-14 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
//                     <Play size={22} className="ml-1 fill-white" />
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Simulated Log / Grade HUD Badge */}
//             <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
//               <span
//                 className={`px-2.5 py-1 rounded text-[10px] sm:text-[11px] font-mono tracking-wider border backdrop-blur-md transition-colors ${
//                   isGraded
//                     ? 'bg-black/75 text-[#e50914] border-[#e50914]/40 font-bold'
//                     : 'bg-black/75 text-zinc-400 border-white/10'
//                 }`}
//               >
//                 {isGraded ? 'COLOR GRADED · REC.709' : 'RAW FLAT LOG PASS'}
//               </span>
//               <span className="hidden sm:inline-block px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono text-zinc-400 border border-white/10">
//                 {activeShot.orientation === 'vertical' ? '9:16 VERTICAL REEL' : '16:9 WIDESCREEN'}
//               </span>
//             </div>

//             {/* Bottom In-Video Control Strip */}
//             <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
//               <div className="flex items-center gap-2 bg-black/75 backdrop-blur-md p-1.5 rounded-md border border-white/10">
//                 <button
//                   onClick={handleTogglePlay}
//                   className="p-1.5 text-zinc-300 hover:text-white rounded hover:bg-white/10 transition-colors"
//                   aria-label={isPlaying ? 'Pause' : 'Play'}
//                 >
//                   {isPlaying ? <Pause size={15} /> : <Play size={15} />}
//                 </button>
//                 <button
//                   onClick={handleToggleMute}
//                   className="p-1.5 text-zinc-300 hover:text-white rounded hover:bg-white/10 transition-colors"
//                   aria-label={isMuted ? 'Unmute' : 'Mute'}
//                 >
//                   {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
//                 </button>
//               </div>

//               {/* Direct Open in Mobile Reels UI */}
//               <button
//                 onClick={() => onOpenReelsUI(activeShot.id)}
//                 className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-xs font-mono text-zinc-300 hover:text-white hover:border-[#e50914] transition-colors"
//               >
//                 <Smartphone size={13} className="text-[#e50914]" />
//                 <span className="hidden sm:inline">Instagram Reels View</span>
//               </button>
//             </div>
//           </div>

//           {/* Shot Selector Thumbnails Grid */}
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
//             {filteredShots.map((shot) => {
//               const isSelected = shot.id === activeShot.id;
//               return (
//                 <button
//                   key={shot.id}
//                   onClick={() => {
//                     setSelectedShotId(shot.id);
//                   }}
//                   className={`text-left p-2 rounded-md border transition-all relative overflow-hidden group ${
//                     isSelected
//                       ? 'bg-white/[0.08] border-[#e50914] shadow-[0_0_12px_rgba(229,9,20,0.25)]'
//                       : 'bg-[#0d0d0d] border-white/5 hover:border-white/20'
//                   }`}
//                 >
//                   <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 mb-1">
//                     <span>{shot.aspectRatio}</span>
//                     {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#e50914]" />}
//                   </div>
//                   <h4 className="text-xs font-serif font-bold text-white truncate">
//                     {shot.title}
//                   </h4>
//                   <p className="text-[10px] text-zinc-400 font-sans truncate mt-0.5">
//                     {shot.location}
//                   </p>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Right Color Grading Specs & Color Palette */}
//         <div className="lg:col-span-4 space-y-6 bg-[#0c0c0c] border border-white/10 rounded-lg p-5 sm:p-7">
//           <div className="space-y-2">
//             <span className="text-[10px] font-mono text-[#e50914] uppercase tracking-wider block">
//               COLORIST SPEC SHEET · {activeShot.aspectRatio} TAKE
//             </span>
//             <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
//               {activeShot.title}
//             </h3>
//             <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
//               {activeShot.description}
//             </p>
//           </div>

//           {/* Color Palette Swatches */}
//           <div className="space-y-2 pt-2 border-t border-white/5">
//             <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
//               <span>Extracted Palette</span>
//               <span>DaVinci Resolve 19</span>
//             </div>
//             <div className="flex h-7 rounded overflow-hidden border border-white/10">
//               {activeShot.palette.map((color, idx) => (
//                 <div
//                   key={idx}
//                   className="flex-1 transition-transform hover:scale-105"
//                   style={{ backgroundColor: color }}
//                   title={color}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Technical Grading Metadata */}
//           <div className="space-y-2.5 pt-2 border-t border-white/5 font-mono text-xs">
//             <div className="flex items-center justify-between py-1 border-b border-white/5">
//               <span className="text-zinc-500">Camera / Setup:</span>
//               <span className="text-zinc-300 text-[11px] text-right max-w-[190px] truncate">
//                 {activeShot.cameraSetup}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-1 border-b border-white/5">
//               <span className="text-zinc-500">Grade Profile:</span>
//               <span className="text-[#e50914] text-[11px] font-medium text-right">
//                 {activeShot.gradeProfile}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-1 border-b border-white/5">
//               <span className="text-zinc-500">Color Science:</span>
//               <span className="text-zinc-300 text-[11px]">
//                 {activeShot.technicalDetails.colorSpace}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-1 border-b border-white/5">
//               <span className="text-zinc-500">Target Gamma:</span>
//               <span className="text-zinc-300 text-[11px]">
//                 {activeShot.technicalDetails.gamma}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-1">
//               <span className="text-zinc-500">Sensor Exposure:</span>
//               <span className="text-zinc-300 text-[11px]">
//                 {activeShot.technicalDetails.isoShutter}
//               </span>
//             </div>
//           </div>

//           <div className="p-3 rounded bg-white/[0.02] border border-white/5 flex items-center gap-2.5 text-xs text-zinc-400 font-sans">
//             <Check size={14} className="text-[#e50914] shrink-0" />
//             <span>Uncut continuous camera take without editorial cuts or speed ramps.</span>
//           </div>

//           {/* Direct CTA */}
//           <button
//             onClick={() => onOpenReelsUI(activeShot.id)}
//             className="w-full py-2.5 rounded bg-white/5 hover:bg-[#e50914] text-xs font-mono font-medium text-white transition-colors flex items-center justify-center gap-2 border border-white/10 hover:border-transparent"
//           >
//             <Smartphone size={14} />
//             <span>Experience in Smartphone Reels Feed</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };
