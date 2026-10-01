/**
 * MIDHUN R — MEDIA REGISTRY & FOLDER UPLOAD GUIDE
 * 
 * FOLDERS & NAMING CONVENTION:
 * 
 * 1. BANNERS (Landscape Reels 16:9 for Hero Showcase):
 *    Folder: /public/banners/
 *    Videos:  landscapereel1.mp4, landscapereel2.mp4 ...
 *    Posters: landscapereel1.webp, landscapereel2.webp ...
 * 
 * 2. REELS (Portrait 9:16 Vertical Videos for Reels Menu & Mobile Reels Feed):
 *    Folder: /public/reels/
 *    Videos:  potraitreel1.mp4, potraitreel2.mp4, potraitreel3.mp4, potraitreel4.mp4, potraitreel5.mp4 ...
 *    Posters: potraitreel1.webp, potraitreel2.webp ...
 * 
 * 3. SINGLE SHOT VIDEOS (Uncut continuous takes with color grading):
 *    Folder: /public/single-shots/
 *      ├── /horizontal/  -> singlevideoh1.mp4, singlevideoh2.mp4 ... (singlevideoh1.webp ...)
 *      └── /vertical/    -> singlevideov1.mp4, singlevideov2.mp4, singlevideov3.mp4 ... (singlevideov1.webp ...)
 * 
 * 4. CAPTURED STILLS (Cinematography still photographs):
 *    Folder: /public/captured-stills/
 *      ├── /horizontal/  -> stillimageh1.jpg, stillimageh2.jpg, stillimageh3.jpg ...
 *      └── /vertical/    -> stillimagev1.jpg, stillimagev2.jpg ...
 */

export interface DynamicSingleShot {
  id: string;
  filename: string;
  orientation: 'horizontal' | 'vertical';
  aspectRatio: '16:9' | '9:16';
  videoUrl: string;
  posterUrl: string;
  title: string;
  location: string;
  lensSetup: string;
  camera: string;
  colorGrade: string;
  caption: string;
  soundTrack: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  tags: string[];
}

export interface DynamicCapturedStill {
  id: string;
  filename: string;
  orientation: 'horizontal' | 'vertical';
  aspectRatio: '16:9' | '9:16';
  imageUrl: string;
  title: string;
  location: string;
  caption: string;
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutterSpeed: string;
  iso: string;
  filmProfile: string;
  year: string;
  category: string;
}

// Initial registered Single-Shot Videos
export const INITIAL_SINGLE_SHOTS: DynamicSingleShot[] = [
  // Vertical Single Shots
  {
    id: 'single-v1',
    filename: 'singlevideov1.mp4',
    orientation: 'vertical',
    aspectRatio: '9:16',
    videoUrl: '/single-shots/vertical/singlevideov1.mp4',
    posterUrl: '/single-shots/vertical/singlevideov1.webp',
    title: 'Tea Valley Mist Drift',
    location: 'Munnar Top Station, Kerala',
    lensSetup: 'Sony FE 24-70mm f/2.8 GM II',
    camera: 'Sony FX3',
    colorGrade: 'Kodak 2383 35mm Print Emulation',
    caption: 'Back to the beginning... One continuous handheld take. Zero cuts, zero speed ramps. Pure morning mountain breeze and soft natural shadow roll-off.',
    soundTrack: 'me_thuun · Original Audio',
    likesCount: 238,
    commentsCount: 16,
    sharesCount: 34,
    tags: ['#ColorGrading', '#DaVinciResolve', '#SonyFX3', '#SingleTake', '#Kerala']
  },
  {
    id: 'single-v2',
    filename: 'singlevideov2.mp4',
    orientation: 'vertical',
    aspectRatio: '9:16',
    videoUrl: '/single-shots/vertical/singlevideov2.mp4',
    posterUrl: '/single-shots/vertical/singlevideov2.webp',
    title: 'Interceptor 650 Twilight Idle',
    location: 'Vagamon Pine Forest Road',
    lensSetup: 'Sigma 35mm f/1.4 Art Cine',
    camera: 'BMPCC 6K Pro',
    colorGrade: 'Nocturnal Cyan-Amber Split',
    caption: 'Single uninterrupted camera orbit as twilight deepens. Metallic reflections preserved without clipped highlights.',
    soundTrack: 'me_thuun · Exhaust Foley',
    likesCount: 382,
    commentsCount: 24,
    sharesCount: 56,
    tags: ['#AutomotiveCinematography', '#RoyalEnfield', '#Colorist', '#CinemaRig']
  },
  {
    id: 'single-v3',
    filename: 'singlevideov3.mp4',
    orientation: 'vertical',
    aspectRatio: '9:16',
    videoUrl: '/single-shots/vertical/singlevideov3.mp4',
    posterUrl: '/single-shots/vertical/singlevideov3.webp',
    title: 'Alleppey Canal Raindrops',
    location: 'Punnamada Lake, Alleppey',
    lensSetup: 'Sony Planar T* 50mm f/1.4',
    camera: 'Sony FX6',
    colorGrade: 'Monsoon Teal & Emerald Curve',
    caption: 'Static locked-off frame capturing heavy rain ripple waves. Color-timed in ACEScct to keep natural water tones intact.',
    soundTrack: 'me_thuun · Monsoon Rain',
    likesCount: 147,
    commentsCount: 11,
    sharesCount: 22,
    tags: ['#MonsoonKerala', '#NatureCinematography', '#FX6', '#ColorGraded']
  },
  // Horizontal Single Shots
  {
    id: 'single-h1',
    filename: 'singlevideoh1.mp4',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    videoUrl: '/single-shots/horizontal/singlevideoh1.mp4',
    posterUrl: '/single-shots/horizontal/singlevideoh1.webp',
    title: 'Highland Mountain Dawn Pan',
    location: 'Western Ghats Range',
    lensSetup: 'Canon CN-E 24mm T1.5 Cine',
    camera: 'Sony FX3 Cine Rig',
    colorGrade: 'Warm Golden Hour Log Transform',
    caption: 'Widescreen continuous pan across mist valleys. Graded to bring out the subtle gradations of morning sun without banding.',
    soundTrack: 'me_thuun · Dawn Chorus',
    likesCount: 412,
    commentsCount: 31,
    sharesCount: 89,
    tags: ['#SingleShot', '#Widescreen', '#ColorGradingShowcase', '#DaVinciResolve']
  },
  {
    id: 'single-h2',
    filename: 'singlevideoh2.mp4',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    videoUrl: '/single-shots/horizontal/singlevideoh2.mp4',
    posterUrl: '/single-shots/horizontal/singlevideoh2.webp',
    title: 'Fort Kochi Heritage Nocturne',
    location: 'Princess Street, Fort Kochi',
    lensSetup: 'Zeiss CP.3 35mm T2.1',
    camera: 'BMPCC 6K Pro',
    colorGrade: 'CineStill 800T Halation Curve',
    caption: 'Uncut static composition capturing wet road reflections and warm tungsten porch lamps after midnight.',
    soundTrack: 'me_thuun · Night Rain',
    likesCount: 275,
    commentsCount: 19,
    sharesCount: 48,
    tags: ['#FilmLook', '#Nocturne', '#FortKochi', '#ColoristWork']
  }
];

// Initial registered Captured Stills
export const INITIAL_CAPTURED_STILLS: DynamicCapturedStill[] = [
  // Horizontal Stills
  {
    id: 'still-1h',
    filename: 'stillimageh1.jpg',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    imageUrl: '/captured-stills/horizontal/stillimageh1.jpg',
    title: 'The Solitary Ridge',
    location: 'Vagamon Highland Ridge, Kerala',
    caption: 'Captured during raw dawn scouting for a documentary shoot. A lone silhouette standing over mountain cloud inversions.',
    camera: 'Sony A7S III / FX3 Rig',
    lens: 'Sigma 24-70mm f/2.8 DG DN Art',
    focalLength: '35mm',
    aperture: 'f/2.8',
    shutterSpeed: '1/250s',
    iso: 'ISO 160',
    filmProfile: 'Kodachrome 64 Print Tone',
    year: '2026',
    category: 'Highland Landscapes'
  },
  {
    id: 'still-2h',
    filename: 'stillimageh2.jpg',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    imageUrl: '/captured-stills/horizontal/stillimageh2.jpg',
    title: 'Volumetric Brass Steam',
    location: 'Heritage Quarter Cafe, Kochi',
    caption: 'Morning light beam illuminating hot artisanal filter coffee in traditional brassware. High contrast macro tonality.',
    camera: 'Sony FX3',
    lens: 'Sony FE 90mm f/2.8 Macro G OSS',
    focalLength: '90mm',
    aperture: 'f/2.0',
    shutterSpeed: '1/320s',
    iso: 'ISO 400',
    filmProfile: 'Warm Portra 400 Cine Curve',
    year: '2026',
    category: 'Artisanal & Culinary Still'
  },
  {
    id: 'still-3h',
    filename: 'stillimageh3.jpg',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    imageUrl: '/captured-stills/horizontal/stillimageh3.jpg',
    title: 'Rain Neon Noir',
    location: 'MG Road, Ernakulam',
    caption: 'Low-angle cinematic frame harvested from nocturnal automotive shoot. Wet pavement reflections with red neon halation.',
    camera: 'BMPCC 6K Pro',
    lens: 'DZOFilm Vespis 50mm T2.1 Cine Prime',
    focalLength: '50mm',
    aperture: 'T2.1',
    shutterSpeed: '1/50s',
    iso: 'ISO 1250',
    filmProfile: 'CineStill 800T Glow',
    year: '2026',
    category: 'Nocturnal Urban Film'
  },
  {
    id: 'still-4h',
    filename: 'stillimageh4.jpg',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    imageUrl: '/captured-stills/horizontal/stillimageh4.jpg',
    title: 'Mirror Calm Snake Boat',
    location: 'Punnamada Lake, Alleppey',
    caption: 'Traditional wooden canoe resting silently over glass-like water beneath brooding monsoon rainclouds.',
    camera: 'Sony FX6',
    lens: 'Sony FE 16-35mm f/2.8 GM II',
    focalLength: '24mm',
    aperture: 'f/4.0',
    shutterSpeed: '1/400s',
    iso: 'ISO 200',
    filmProfile: 'Fujichrome Provia 100F',
    year: '2026',
    category: 'Monsoon Waters'
  },
  // Vertical Stills
  {
    id: 'still-1v',
    filename: 'stillimagev1.jpg',
    orientation: 'vertical',
    aspectRatio: '9:16',
    imageUrl: '/captured-stills/vertical/stillimagev1.jpg',
    title: 'Wayanad Ghats Hairpin Mist',
    location: 'Thamarassery Churam Pass',
    caption: 'Vertical cinema frame highlighting sheer mountain drops and twisting misty asphalt roads in North Kerala.',
    camera: 'Sony FX3',
    lens: 'Sony FE 24-70mm f/2.8 GM II',
    focalLength: '28mm',
    aperture: 'f/3.5',
    shutterSpeed: '1/200s',
    iso: 'ISO 320',
    filmProfile: 'Moody Emerald Curve',
    year: '2026',
    category: 'Vertical Mountain Landscapes'
  },
  {
    id: 'still-2v',
    filename: 'stillimagev2.jpg',
    orientation: 'vertical',
    aspectRatio: '9:16',
    imageUrl: '/captured-stills/vertical/stillimagev2.jpg',
    title: 'Fort Kochi Colonial Rain Lantern',
    location: 'Heritage Quarter, Fort Kochi',
    caption: 'Vertical low-light portrait of heritage colonial street drenched in monsoon rain with warm incandescent glow.',
    camera: 'BMPCC 6K Pro',
    lens: 'Sigma 35mm f/1.4 Art',
    focalLength: '35mm',
    aperture: 'f/1.8',
    shutterSpeed: '1/60s',
    iso: 'ISO 800',
    filmProfile: 'Nocturne CineStill 800T',
    year: '2026',
    category: 'Vertical Urban Cinematography'
  }
];
