/**
 * MIDHUN R — VIDEO EDITOR & COLORIST PORTFOLIO DATA
 * 
 * FOLDER ARCHITECTURE GUIDE FOR UPLOADING MEDIA:
 * 
 * 1. BANNERS (Landscape Reels in 16:9 for Hero Showcase):
 *    Folder: /public/banners/
 *    Files:  landscapereel1.mp4, landscapereel2.mp4, landscapereel3.mp4 ...
 *    Posters: landscapereel1.webp, landscapereel2.webp ...
 * 
 * 2. REELS (Portrait 9:16 Vertical Videos for Reels Menu & Smartphone Scroll):
 *    Folder: /public/reels/
 *    Files:  potraitreel1.mp4, potraitreel2.mp4, potraitreel3.mp4 ...
 *    Posters: potraitreel1.webp, potraitreel2.webp ...
 * 
 * 3. SINGLE SHOT VIDEOS (Uncut continuous takes with color grading):
 *    Folder: /public/single-shots/
 *      ├── /horizontal/  -> singlevideoh1.mp4, singlevideoh2.mp4 ... (singlevideoh1.webp ...)
 *      └── /vertical/    -> singlevideov1.mp4, singlevideov2.mp4, singlevideov3.mp4 ...
 * 
 * 4. CAPTURED STILLS (Cinematography still photographs):
 *    Folder: /public/captured-stills/
 *      ├── /horizontal/  -> stillimageh1.jpg, stillimageh2.jpg, stillimageh3.jpg ...
 *      └── /vertical/    -> stillimagev1.jpg, stillimagev2.jpg ...
 */

export interface Project {
  id: string;
  type: 'landscape' | 'portrait';
  aspectRatio: '16:9' | '9:16';
  number: string;
  totalInType: string;
  video: string;
  poster: string;
  title: string;
  category: string;
  duration: string;
  tagline: string;
  description: string;
  editingFocus: string[];
  tools: string[];
  instagramUrl?: string;
  year: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  experience: string;
  avatar: string;
  tagline: string;
  bio: string;
  email: string;
  instagram: string;
  linkedin: string;
  whatsapp: string;
  whatsappNumber: string;
  location: string;
  skills: string[];
  software: {
    name: string;
    level: string;
    specialty: string;
  }[];
}

export const PROFILE: ProfileData = {
  name: 'MIDHUN R',
  handle: '@me_thuun',
  role: 'VIDEO EDITOR & COLORIST',
  experience: '3+ Years Experience',
  avatar: '/posters/avatar.webp',
  tagline: 'Stories That Feel Real',
  bio: "I'm a video editor and colorist focused on creating engaging short-form, cinematic, and social media content. I work with pacing, transitions, sound design, color, and visual storytelling to turn raw footage into content that captivates audiences.",
  email: 'midhunrpillai4059@gmail.com',
  instagram: 'https://instagram.com/me_thuun',
  linkedin: 'https://www.linkedin.com/in/midhun-r-/',
  whatsapp: 'https://wa.me/917902840609',
  whatsappNumber: '+91 7902840609',
  location: 'Kerala, India',
  skills: [
    'Video Editing',
    'Color Grading',
    'Sound Design',
    'Motion Graphics',
    'Storytelling',
    'Short-form Content',
    'Pacing & Retention',
    'Audio Sync & Beat Cutting'
  ],
  software: [
    { name: 'Adobe Premiere Pro', level: 'Primary NLE', specialty: 'Precision timeline cutting & multi-cam workflow' },
    { name: 'After Effects', level: 'Advanced', specialty: 'Kinetic typography, tracking & visual transitions' },
    { name: 'DaVinci Resolve', level: 'Advanced', specialty: 'Cinematic color grading & LUT development' },
    { name: 'Adobe Photoshop', level: 'Proficient', specialty: 'Custom matte masks & poster graphics' },
    { name: 'CapCut', level: 'Rapid Mobile', specialty: 'Fast short-form turnaround & trending pacing' }
  ]
};

// 1. Landscape Banners (16:9) stored in /public/banners/
export const LANDSCAPE_PROJECTS: Project[] = [
  {
    id: 'hero-01',
    type: 'landscape',
    aspectRatio: '16:9',
    number: '01',
    totalInType: '02',
    video: '/banners/landscapereel1.mp4',
    poster: '/banners/landscapereel1.webp',
    title: 'THE WESTERN GHATS',
    category: 'Travel / Cinematic Film',
    duration: '0:48',
    tagline: 'Monsoon mist, emerald roads and cinematic flow',
    description: 'A cinematic landscape showcase cut to emphasize the untamed beauty of Kerala’s highlands. Features custom film curve emulation, deep forest atmospheric sound design, and deliberate pacing that breathes.',
    editingFocus: ['Monsoon atmosphere sound design', 'Film curve color grade', 'Rhythmic speed ramps'],
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'hero-02',
    type: 'landscape',
    aspectRatio: '16:9',
    number: '02',
    totalInType: '02',
    video: '/banners/landscapereel2.mp4',
    poster: '/banners/landscapereel2.webp',
    title: 'KOCHI NOCTURNE',
    category: 'Automotive / Night Commercial',
    duration: '0:42',
    tagline: 'Rain-slicked asphalt, neon reflections and pulse pacing',
    description: 'High-contrast nocturnal automotive edit highlighting vehicle contours under city lights. Engineered with punchy bass drops, precise audio-to-cut synchronization, and neon highlight halation.',
    editingFocus: ['Neon color separation', 'Engine roar audio mixing', 'Dynamic match cuts'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'hero-03',
    type: 'landscape',
    aspectRatio: '16:9',
    number: '03',
    totalInType: '03',
    video: '/banners/landscapereel3.mp4',
    poster: '/banners/landscapereel3.webp',
    title: 'THE SUNDAY DETOUR',
    category: 'Travel / Storytelling Film',
    duration: '0:XX',
    tagline: 'One tea plan. One sunrise. 300 kilometers later.',
    description: 'A spontaneous travel story built around a simple chat between two friends. What starts as a casual Sunday tea plan quickly turns into an unexpected journey to Munnar, hundreds of kilometers from home. The edit uses conversational storytelling, chat-screen transitions, sunrise visuals, and a sense of escalating adventure to turn an ordinary plan into an unforgettable road trip.',
    editingFocus: ['Chat-based storytelling', 'Sunrise cinematic grading', 'Rhythmic narrative pacing'],
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  }
];

// 2. Vertical Reels (9:16) stored in /public/reels/
export const PORTRAIT_PROJECTS: Project[] = [
  {
    id: 'reel-01',
    type: 'portrait',
    aspectRatio: '9:16',
    number: '01',
    totalInType: '05',
    video: '/reels/potraitreel1.mp4',
    poster: '/reels/potraitreel1.webp',
    title: 'KERALA ROADS',
    category: 'Travel / Cinematic',
    duration: '0:32',
    tagline: 'Misty hairpin bends & mountain tarmac flow',
    description: 'A high-impact short-form edit capturing the misty curves, monsoon tarmac, and emerald canopy of Vagamon. Cut with momentum-preserving transitions and immersive tire-on-wet-road foley.',
    editingFocus: ['Pacing & momentum', 'Atmospheric rain foley', 'Whip-pan transitions'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'reel-02',
    type: 'portrait',
    aspectRatio: '9:16',
    number: '02',
    totalInType: '05',
    video: '/reels/potraitreel2.mp4',
    poster: '/reels/potraitreel2.webp',
    title: 'POROTTA & BEEF',
    category: 'Food / Lifestyle',
    duration: '0:28',
    tagline: 'Sizzling culinary rhythm & sensory audio',
    description: 'Sensory gastronomic reel showcasing authentic Malabar street food. Features micro-speed ramps, macro steam detail, and rich audio layering of oil crackles, blade chops, and spice sizzling.',
    editingFocus: ['Macro sound design', 'Warm saturation color grade', 'Rhythmic beat sync'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'CapCut'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'reel-03',
    type: 'portrait',
    aspectRatio: '9:16',
    number: '03',
    totalInType: '05',
    video: '/reels/potraitreel3.mp4',
    poster: '/reels/potraitreel3.webp',
    title: 'ROYAL ENFIELD 650',
    category: 'Automotive / Commercial',
    duration: '0:45',
    tagline: 'Highland rumble, twin-cylinder roar & twilight haze',
    description: 'Commercial promo cut for a custom cafe racer build. Combines moody twilight lighting with low-frequency rumble design, subtle anamorphic streak glows, and crisp typography overlays.',
    editingFocus: ['Exhaust rumble audio mastering', 'Kinetic typography', 'Twilight tone balancing'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'reel-04',
    type: 'portrait',
    aspectRatio: '9:16',
    number: '04',
    totalInType: '05',
    video: '/reels/potraitreel4.mp4',
    poster: '/reels/potraitreel4.webp',
    title: 'ALLEPPEY MONSOON',
    category: 'Nature / Mood',
    duration: '0:35',
    tagline: 'Backwater silence, falling raindrops & lo-fi cadence',
    description: 'Poetic atmospheric piece documenting Alleppey’s backwater canals in heavy rain. Gentle cross-dissolves, organic rain foley, and muted teal-and-green tones provide deep relaxation and visual focus.',
    editingFocus: ['Lo-fi acoustic sync', 'Water ripple soundscapes', 'Subtle film grain overlay'],
    tools: ['DaVinci Resolve', 'Premiere Pro'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  },
  {
    id: 'reel-05',
    type: 'portrait',
    aspectRatio: '9:16',
    number: '05',
    totalInType: '05',
    video: '/reels/potraitreel5.mp4',
    poster: '/reels/potraitreel5.webp',
    title: 'STREET COFFEE CULTURE',
    category: 'Lifestyle / Culture',
    duration: '0:26',
    tagline: 'Specialty brew ritual in Fort Kochi',
    description: 'A snappy aesthetic reel created for a specialty artisanal coffee roastery. Employs punchy snap zooms, warm timber grading, liquid pour acoustics, and high retention pacing built for Instagram.',
    editingFocus: ['Short-form retention hook', 'Liquid acoustics mix', 'Analog warm color palette'],
    tools: ['Premiere Pro', 'After Effects', 'CapCut'],
    instagramUrl: 'https://instagram.com/me_thuun',
    year: '2026'
  }
];

export const ALL_PROJECTS: Project[] = [...LANDSCAPE_PROJECTS, ...PORTRAIT_PROJECTS];

export interface GradedShot {
  id: string;
  number: string;
  total: string;
  orientation: 'horizontal' | 'vertical';
  aspectRatio: '16:9' | '9:16';
  title: string;
  location: string;
  cameraSetup: string;
  gradeProfile: string;
  palette: string[];
  description: string;
  video: string;
  poster: string;
  technicalDetails: {
    colorSpace: string;
    gamma: string;
    lut: string;
    isoShutter: string;
  };
}

export interface CapturedStill {
  id: string;
  number: string;
  total: string;
  orientation: 'horizontal' | 'vertical';
  aspectRatio: '16:9' | '9:16';
  title: string;
  location: string;
  focalLength: string;
  aperture: string;
  camera: string;
  filmEmulation: string;
  description: string;
  image: string;
  category: string;
}

// 3. Single-Shot Graded Takes (Stored in /public/single-shots/horizontal and /vertical)
export const GRADED_SHOTS: GradedShot[] = [
  // Horizontal Single Shots
  {
    id: 'graded-h1',
    number: '01',
    total: '05',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'MUNNAR HIGHLANDS MIST',
    location: 'Munnar, Western Ghats',
    cameraSetup: 'Sony FX3 · 24-70mm GM II · Continuous Single Take',
    gradeProfile: 'Kodak 2383 Film Print Emulation',
    palette: ['#1c2826', '#3b5249', '#519872', '#a4b494', '#bec5ad'],
    description: 'An uncut single-shot take capturing morning mountain mist creeping over rolling emerald slopes. Graded with custom S-Log3 to Rec.709 transformation with subtle halation and deep forest shadow rolloff.',
    video: '/single-shots/horizontal/singlevideoh1.mp4',
    poster: '/single-shots/horizontal/singlevideoh1.webp',
    technicalDetails: {
      colorSpace: 'DaVinci Wide Gamut / Intermediate',
      gamma: 'Rec.709',
      lut: 'Custom Film Curve - Western Ghats v2',
      isoShutter: 'ISO 800 · 1/50s · f/4.0'
    }
  },
  {
    id: 'graded-h2',
    number: '02',
    total: '05',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'FORT KOCHI DUSK BLUE HOUR',
    location: 'Fort Kochi Heritage Quarter',
    cameraSetup: 'Blackmagic Pocket 6K Pro · 35mm T1.5 Cine Prime',
    gradeProfile: 'Cyan-Amber Nocturnal Split Tone',
    palette: ['#0d1b2a', '#1b263b', '#415a77', '#f4a261', '#e76f51'],
    description: 'A continuous unedited static camera capture outside a heritage colonial cafe at twilight. Preserves the wet neon tarmac reflections while isolating incandescent warm lantern tones without clipping highlights.',
    video: '/single-shots/horizontal/singlevideoh2.mp4',
    poster: '/single-shots/horizontal/singlevideoh2.webp',
    technicalDetails: {
      colorSpace: 'BMD Film Gen 5',
      gamma: 'ACEScct',
      lut: 'Custom Night Street Halation v4',
      isoShutter: 'ISO 1250 · 1/48s · T2.0'
    }
  },
  // Vertical Single Shots
  {
    id: 'graded-v1',
    number: '03',
    total: '05',
    orientation: 'vertical',
    aspectRatio: '9:16',
    title: 'VAGAMON MISTY HAIRPIN',
    location: 'Vagamon Pine Pass, Kerala',
    cameraSetup: 'Sony FX3 · 35mm f/1.4 GM · Vertical Gimbal Walk',
    gradeProfile: 'Emerald S-Log3 Native Curve',
    palette: ['#132a13', '#31572c', '#4f772d', '#90a955', '#ecf39e'],
    description: 'Continuous vertical single-shot tracking up a foggy mountain curve. Graded specifically for high-contrast mobile displays with soft highlights and natural greens.',
    video: '/single-shots/vertical/singlevideov1.mp4',
    poster: '/single-shots/vertical/singlevideov1.webp',
    technicalDetails: {
      colorSpace: 'S-Gamut3.Cine',
      gamma: 'S-Log3',
      lut: 'Custom Mountain Forest v3',
      isoShutter: 'ISO 640 · 1/50s · f/2.0'
    }
  },
  {
    id: 'graded-v2',
    number: '04',
    total: '05',
    orientation: 'vertical',
    aspectRatio: '9:16',
    title: 'CONTINENTAL 650 EXHAUST IDLE',
    location: 'Highland Ridge Lookout',
    cameraSetup: 'BMPCC 6K Pro · 50mm T2.1 Cine',
    gradeProfile: 'Warm Dusk Tungsten & Metallic Chrome',
    palette: ['#2b2d42', '#8d99ae', '#edf2f4', '#ef233c', '#d90429'],
    description: 'Vertical locked-off take showcasing metal textures, twilight sky gradients, and exhaust acoustics without any timeline cuts.',
    video: '/single-shots/vertical/singlevideov2.mp4',
    poster: '/single-shots/vertical/singlevideov2.webp',
    technicalDetails: {
      colorSpace: 'Blackmagic Design Gen 5',
      gamma: 'Extended Video',
      lut: 'Warm Dusk Halation v2',
      isoShutter: 'ISO 1000 · 1/48s · T2.8'
    }
  },
  {
    id: 'graded-v3',
    number: '05',
    total: '05',
    orientation: 'vertical',
    aspectRatio: '9:16',
    title: 'BACKWATER CANAL RAINDROPS',
    location: 'Punnamada Lake, Alleppey',
    cameraSetup: 'Sony FX6 · 50mm Planar T* 1.4',
    gradeProfile: 'Muted Teal Monsoon Atmosphere',
    palette: ['#003049', '#d62828', '#fdf0d5', '#669bbc', '#003049'],
    description: 'Uninterrupted static vertical framing capturing rain drops striking glass-calm water. Highlights deep shadow retention and natural water specular separation.',
    video: '/single-shots/vertical/singlevideov3.mp4',
    poster: '/single-shots/vertical/singlevideov3.webp',
    technicalDetails: {
      colorSpace: 'Sony S-Gamut3',
      gamma: 'S-Log3',
      lut: 'Monsoon Water Teal v1',
      isoShutter: 'ISO 800 · 1/50s · f/2.8'
    }
  }
];

// 4. Captured Stills (Stored in /public/captured-stills/horizontal and /vertical)
export const CAPTURED_STILLS: CapturedStill[] = [
  // Horizontal Stills
  {
    id: 'still-h1',
    number: '01',
    total: '06',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'THE RIDGE AT DAWN',
    location: 'Western Ghats Ridge, Vagamon',
    focalLength: '35mm Anamorphic',
    aperture: 'f/2.8',
    camera: 'Full Frame Cinema Camera',
    filmEmulation: 'Kodachrome 64 Tone',
    description: 'A solitary traveler framed against cascading monsoon cloud seas at sunrise. Captured in high dynamic range with natural edge falloff.',
    image: '/captured-stills/horizontal/stillimageh1.jpg',
    category: 'Cinematic Mountain Landscapes'
  },
  {
    id: 'still-h2',
    number: '02',
    total: '06',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'BRASS & VOLUMETRIC STEAM',
    location: 'Old Town Heritage Roastery',
    focalLength: '85mm Macro',
    aperture: 'f/1.8',
    camera: 'Sony Cine Setup',
    filmEmulation: 'Warm Portra 400 Curve',
    description: 'Volumetric shafts of morning light illuminating rising steam from South Indian brass filter coffee. Low-key shadow depth with warm golden highlights.',
    image: '/captured-stills/horizontal/stillimageh2.jpg',
    category: 'Culinary & Lifestyle Macro'
  },
  {
    id: 'still-h3',
    number: '03',
    total: '06',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'NEON REFLECTIONS ON RAIN',
    location: 'MG Road, Kochi Night',
    focalLength: '50mm Cinema Prime',
    aperture: 'f/1.4',
    camera: 'Low-Light Cinema Rig',
    filmEmulation: 'CineStill 800T Halation',
    description: 'Deep nocturnal reflections on slick rainy asphalt. Natural red glow halation around street lamps with rich deep shadow retention.',
    image: '/captured-stills/horizontal/stillimageh3.jpg',
    category: 'Urban Film Noir'
  },
  {
    id: 'still-h4',
    number: '04',
    total: '06',
    orientation: 'horizontal',
    aspectRatio: '16:9',
    title: 'MONSOON SILENCE ON WATER',
    location: 'Punnamada Lake, Alleppey',
    focalLength: '28mm Wide Cinema',
    aperture: 'f/4.0',
    camera: 'Full Frame Rig',
    filmEmulation: 'Fujichrome Provia 100F',
    description: 'A traditional wooden canoe suspended on glass-like water beneath brooding monsoon squall clouds. Pristine teal and deep slate-grey separation.',
    image: '/captured-stills/horizontal/stillimageh4.jpg',
    category: 'Backwater Atmosphere'
  },
  // Vertical Stills
  {
    id: 'still-v1',
    number: '05',
    total: '06',
    orientation: 'vertical',
    aspectRatio: '9:16',
    title: 'MUNNAR TEA VALLEY EXPEDITION',
    location: 'Munnar Highland Trail',
    focalLength: '35mm Cine Prime',
    aperture: 'f/2.0',
    camera: 'Sony FX3',
    filmEmulation: 'Kodak Portra 400 Emerald Tone',
    description: 'Vertical composition framing the majestic misty tea garden contours with a lone silhouette hiker traversing the dawn slopes.',
    image: '/captured-stills/vertical/stillimagev1.jpg',
    category: 'Vertical Mountain Landscapes'
  },
  {
    id: 'still-v2',
    number: '06',
    total: '06',
    orientation: 'vertical',
    aspectRatio: '9:16',
    title: 'FORT KOCHI RAIN LANTERN',
    location: 'Heritage Quarter, Fort Kochi',
    focalLength: '50mm Anamorphic',
    aperture: 'f/1.8',
    camera: 'Blackmagic Pocket 6K Pro',
    filmEmulation: 'Nocturne CineStill 800T',
    description: 'Monsoon night rain reflections caught under colonial street lamps. Rich vertical depth of field with cinematic wet road bokeh.',
    image: '/captured-stills/vertical/stillimagev2.jpg',
    category: 'Vertical Urban Cinematography'
  }
];
