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
  type: "landscape" | "portrait";
  aspectRatio: "16:9" | "9:16";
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
  name: "MIDHUN R",
  handle: "@me_thuun",
  role: "VIDEO EDITOR & COLORIST",
  experience: "3+ Years Experience",
  avatar: "/posters/avatar.webp",
  tagline: "Stories That Feel Real",
  bio: "I'm a video editor and colorist focused on creating engaging short-form, cinematic, and social media content. I work with pacing, transitions, sound design, color, and visual storytelling to turn raw footage into content that captivates audiences.",
  email: "midhunrpillai4059@gmail.com",
  instagram: "https://instagram.com/me_thuun",
  linkedin: "https://www.linkedin.com/in/midhun-r-/",
  whatsapp: "https://wa.me/917902840609",
  whatsappNumber: "+91 7902840609",
  location: "Kerala, India",
  skills: [
    "Video Editing",
    "Color Grading",
    "Sound Design",
    "Motion Graphics",
    "Storytelling",
    "Short-form Content",
    "Pacing & Retention",
    "Audio Sync & Beat Cutting",
  ],
  software: [
    {
      name: "Adobe Premiere Pro",
      level: "Primary NLE",
      specialty: "Precision timeline cutting & multi-cam workflow",
    },
    {
      name: "After Effects",
      level: "Advanced",
      specialty: "Kinetic typography, tracking & visual transitions",
    },
    {
      name: "DaVinci Resolve",
      level: "Advanced",
      specialty: "Cinematic color grading & LUT development",
    },
    {
      name: "Adobe Photoshop",
      level: "Proficient",
      specialty: "Custom matte masks & poster graphics",
    },
    {
      name: "CapCut",
      level: "Rapid Mobile",
      specialty: "Fast short-form turnaround & trending pacing",
    },
  ],
};

// 1. Landscape Banners (16:9) stored in /public/banners/
export const LANDSCAPE_PROJECTS: Project[] = [
{
  id: "hero-01",
  type: "landscape",
  aspectRatio: "16:9",
  number: "01",
  totalInType: "02",
  video: "/banners/landscapereel1.mp4",
  poster: "/banners/landscapereel1.webp",
  title: "GAP ROAD",
  category: "Motorcycle / Cinematic Ride",
  duration: "0:45",
  tagline: "Misty roads, endless corners and an Interceptor 650.",
  description:
    "A cinematic motorcycle ride through Gap Road, Munnar, captured in misty and rainy conditions. The edit focuses on the character of the Royal Enfield Interceptor 650 and the winding mountain road, highlighting the smooth corners, changing weather and rhythm of the ride through one of Munnar’s most enjoyable stretches of road.",
  editingFocus: [
    "Rain and mist atmosphere",
    "Cinematic motorcycle color grade",
    "Cornering-focused pacing",
  ],
  tools: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "hero-02",
  type: "landscape",
  aspectRatio: "16:9",
  number: "02",
  totalInType: "03",
  video: "/banners/landscapereel2.mp4",
  poster: "/banners/landscapereel2.webp",
  title: "THE SUNDAY DETOUR",
  category: "Travel / Storytelling Film",
  duration: "0:34",
  tagline: "One quick errand. 300+ kilometers later.",
  description:
    "A fast-paced travel story built around two friends casually heading out with a simple excuse: going out for a test. What begins as a nearby trip unexpectedly turns into a 300+ kilometer journey to Munnar. The entire film was shot using the front camera of an iPhone 14 Pro Max, with the footage color graded using the iPhone’s native photo editing tools. Most of the film is built from single-shot clips, with chat messages, bike engines, camera movement and transition sound effects layered into the edit to create a spontaneous and energetic road-trip experience.",
  editingFocus: [
    "Front-camera cinematography",
    "Fast-paced narrative editing",
    "Chat and environmental sound design",
    "iPhone-native color grading",
  ],
  tools: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "hero-03",
  type: "landscape",
  aspectRatio: "16:9",
  number: "03",
  totalInType: "03",
  video: "/banners/landscapereel3.mp4",
  poster: "/banners/landscapereel3.webp",
  title: "DHANUSHKODI",
  category: "Travel / Music Film",
  duration: "0:26",
  tagline: "A road trip cut to the rhythm of Jiya Laage Na.",
  description:
    "A fast-paced cinematic travel edit from a trip to Dhanushkodi, built around the rhythm and emotion of Jiya Laage Na. The film combines rapid cuts, changing landscapes and moments from the journey to capture the energy of travelling through Dhanushkodi while keeping the edit tightly synchronized with the music.",
  editingFocus: [
    "Music-synchronized cuts",
    "Fast-paced travel editing",
    "Cinematic travel color grade",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
  {
  id: "hero-04",
  type: "landscape",
  aspectRatio: "16:9",
  number: "04",
  totalInType: "04",
  video: "/banners/landscapereel4.mp4",
  poster: "/banners/landscapereel4.webp",
  title: "DAWN RIDE",
  category: "Motorcycle / Morning Cinematic",
  duration: "0:15",
  tagline: "One morning. Two perspectives. One ride.",
  description:
    "A short morning ride film built around two contrasting moments: getting ready for the ride and pushing the bike down the open road. Both sequences were shot using the iPhone front camera and graded using the phone’s native color editing tools. The edit layers the two perspectives one after another, with the soundscape evolving from quiet morning birdsong during the preparation shots into the raw sound of the bike at speed, creating a sharp transition from calm to motion.",
  editingFocus: [
    "Dual-perspective storytelling",
    "iPhone front-camera cinematography",
    "Native iPhone color grading",
    "Sound-driven scene transitions",
  ],
  tools: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
  {
    id: "hero-05",
    type: "landscape",
    aspectRatio: "16:9",
    number: "05",
    totalInType: "05",
    video: "/banners/landscapereel5.mp4",
    poster: "/banners/landscapereel5.webp",
    title: "SHOT ON IPHONE 14 PRO",
    category: "Mobile Cinematography / Camera Showcase",
    duration: "0:24",
    tagline:
      "A new iPhone launches. These shots were already in the camera roll.",
    description:
      "A cinematic showcase built around the launch of the iPhone 18 Pro, followed by a collection of single-shot footage captured entirely on an iPhone 14 Pro. The edit explores how much cinematic detail can be achieved with a phone that is already a few generations old, using carefully composed shots, natural light, movement and color grading to showcase the camera’s capabilities.",
    editingFocus: [
      "Mobile cinematography",
      "Cinematic color grading",
      "Shot selection and visual pacing",
    ],
    tools: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
    instagramUrl: "https://instagram.com/me_thuun",
    year: "2026",
  },
];

// 2. Vertical Reels (9:16) stored in /public/reels/
export const PORTRAIT_PROJECTS: Project[] = [
{
  id: "reel-01",
  type: "portrait",
  aspectRatio: "9:16",
  number: "01",
  totalInType: "05",
  video: "/reels/potraitreel1.mp4",
  poster: "/reels/potraitreel1.webp",
  title: "A YEAR IN FRAMES",
  category: "Personal / Creative Edit",
  duration: "0:49",
  tagline: "One year. Different versions of the same person.",
  description:
    "A visual timeline built from self-shot footage captured over the course of one year on an iPhone. Each clip reflects a different look, moment and stage of personal change. The transitions are built around matching body movements between shots — such as reaching up to touch the hair — allowing one version of me to seamlessly transform into another with a completely different appearance, beard, hairstyle and overall look.",
  editingFocus: [
    "Match-cut transitions",
    "Movement-based continuity",
    "One-year visual progression",
    "Creative shot sequencing",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "reel-02",
  type: "portrait",
  aspectRatio: "9:16",
  number: "02",
  totalInType: "05",
  video: "/reels/potraitreel2.mp4",
  poster: "/reels/potraitreel2.webp",
  title: "FRAGMENTS OF 2020",
  category: "Personal / Visual Montage",
  duration: "0:44",
  tagline: "A year of moments, places, emotions and everything in between.",
  description:
    "A visual fusion built from moments captured throughout 2020. The film brings together different places, timelines, cultures and experiences — from waterfalls and changing landscapes to cultural performances such as Kathakali. Rather than following a traditional story, the edit connects these fragments through music, body movements and visual transitions, shifting frames from top to bottom, bottom to top and between matching movements. Happiness, sadness, highs, lows and everything witnessed during the year come together as one continuous visual memory.",
  editingFocus: [
    "Music-driven visual editing",
    "Movement-based transitions",
    "Frame direction and visual flow",
    "Cultural and travel montage",
    "Emotional visual storytelling",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "reel-03",
  type: "portrait",
  aspectRatio: "9:16",
  number: "03",
  totalInType: "05",
  video: "/reels/potraitreel3.mp4",
  poster: "/reels/potraitreel3.webp",
  title: "SOLO VLOG",
  category: "Motorcycle / Solo Travel",
  duration: "0:51",
  tagline: "One bike, quiet roads and a ride deep into the hills.",
  description:
    "A calm-paced solo motorcycle vlog from a ride on a Royal Enfield Classic 350 to Mammalakandam. The journey moves through narrow roads, waterfalls and stretches of forest, with the phone placed at different locations to capture the ride from multiple perspectives. The opening wide-angle shot establishes the journey with a broad view extending from the road to the sky, setting the tone for the rest of the film. Rather than relying on fast cuts, the edit gives each location and moment room to breathe, creating a peaceful visual experience from an unplanned solo ride.",
  editingFocus: [
    "Calm-paced storytelling",
    "Wide-angle visual composition",
    "Solo travel cinematography",
    "Location-based shot sequencing",
    "Natural visual pacing",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "reel-04",
  type: "portrait",
  aspectRatio: "9:16",
  number: "04",
  totalInType: "05",
  video: "/reels/potraitreel4.mp4",
  poster: "/reels/potraitreel4.webp",
  title: "SHOT ON IPHONE 14 PRO",
  category: "Mobile Cinematography / Music Edit",
  duration: "0:13",
  tagline: "Portrait frames, captured on an iPhone 14 Pro and cut to the rhythm.",
  description:
    "A portrait-format visual edit created entirely from footage captured on an iPhone 14 Pro. The reel brings together a different selection of vertical shots, focusing on composition, movement and visual detail while the cuts and transitions are synchronized closely with the music. The edit explores how portrait framing and rhythm can transform simple mobile footage into a cinematic visual sequence.",
  editingFocus: [
    "Music-synchronized editing",
    "Portrait composition",
    "Mobile cinematography",
    "Rhythmic visual transitions",
    "Shot selection and sequencing",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
{
  id: "reel-05",
  type: "portrait",
  aspectRatio: "9:16",
  number: "05",
  totalInType: "05",
  video: "/reels/potraitreel5.mp4",
  poster: "/reels/potraitreel5.webp",
  title: "WHAT WOULD YOU BUY?",
  category: "Creative / Short-Form Edit",
  duration: "0:14",
  tagline: "Different choices. Different frames. One visual concept.",
  description:
    "A short-form portrait edit built around a simple choice-based concept. Each new shot presents a different option through on-screen captions, moving from an iPhone Pro to a motorcycle and a Ladakh ride, and finally to a complete camera and lens setup. The reel uses a sequence of differently color-graded shots, with each frame given its own visual tone and theme to keep the transitions visually distinct while the captions drive the concept.",
  editingFocus: [
    "Caption-driven storytelling",
    "Color-graded visual variations",
    "Portrait shot composition",
    "Fast visual sequencing",
    "Short-form concept editing",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  instagramUrl: "https://instagram.com/me_thuun",
  year: "2026",
},
];

export const ALL_PROJECTS: Project[] = [
  ...LANDSCAPE_PROJECTS,
  ...PORTRAIT_PROJECTS,
];

export interface GradedShot {
  id: string;
  number: string;
  total: string;
  orientation: "horizontal" | "vertical";
  aspectRatio: "16:9" | "9:16";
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
  orientation: "horizontal" | "vertical";
  aspectRatio: "16:9" | "9:16";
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
    id: "graded-h1",
    number: "01",
    total: "05",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "MUNNAR HIGHLANDS MIST",
    location: "Munnar, Western Ghats",
    cameraSetup: "Sony FX3 · 24-70mm GM II · Continuous Single Take",
    gradeProfile: "Kodak 2383 Film Print Emulation",
    palette: ["#1c2826", "#3b5249", "#519872", "#a4b494", "#bec5ad"],
    description:
      "An uncut single-shot take capturing morning mountain mist creeping over rolling emerald slopes. Graded with custom S-Log3 to Rec.709 transformation with subtle halation and deep forest shadow rolloff.",
    video: "/single-shots/horizontal/singlevideoh1.mp4",
    poster: "/single-shots/horizontal/singlevideoh1.webp",
    technicalDetails: {
      colorSpace: "DaVinci Wide Gamut / Intermediate",
      gamma: "Rec.709",
      lut: "Custom Film Curve - Western Ghats v2",
      isoShutter: "ISO 800 · 1/50s · f/4.0",
    },
  },
  {
    id: "graded-h2",
    number: "02",
    total: "05",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "FORT KOCHI DUSK BLUE HOUR",
    location: "Fort Kochi Heritage Quarter",
    cameraSetup: "Blackmagic Pocket 6K Pro · 35mm T1.5 Cine Prime",
    gradeProfile: "Cyan-Amber Nocturnal Split Tone",
    palette: ["#0d1b2a", "#1b263b", "#415a77", "#f4a261", "#e76f51"],
    description:
      "A continuous unedited static camera capture outside a heritage colonial cafe at twilight. Preserves the wet neon tarmac reflections while isolating incandescent warm lantern tones without clipping highlights.",
    video: "/single-shots/horizontal/singlevideoh2.mp4",
    poster: "/single-shots/horizontal/singlevideoh2.webp",
    technicalDetails: {
      colorSpace: "BMD Film Gen 5",
      gamma: "ACEScct",
      lut: "Custom Night Street Halation v4",
      isoShutter: "ISO 1250 · 1/48s · T2.0",
    },
  },
  // Vertical Single Shots
  {
    id: "graded-v1",
    number: "03",
    total: "05",
    orientation: "vertical",
    aspectRatio: "9:16",
    title: "VAGAMON MISTY HAIRPIN",
    location: "Vagamon Pine Pass, Kerala",
    cameraSetup: "Sony FX3 · 35mm f/1.4 GM · Vertical Gimbal Walk",
    gradeProfile: "Emerald S-Log3 Native Curve",
    palette: ["#132a13", "#31572c", "#4f772d", "#90a955", "#ecf39e"],
    description:
      "Continuous vertical single-shot tracking up a foggy mountain curve. Graded specifically for high-contrast mobile displays with soft highlights and natural greens.",
    video: "/single-shots/vertical/singlevideov1.mp4",
    poster: "/single-shots/vertical/singlevideov1.webp",
    technicalDetails: {
      colorSpace: "S-Gamut3.Cine",
      gamma: "S-Log3",
      lut: "Custom Mountain Forest v3",
      isoShutter: "ISO 640 · 1/50s · f/2.0",
    },
  },
  {
    id: "graded-v2",
    number: "04",
    total: "05",
    orientation: "vertical",
    aspectRatio: "9:16",
    title: "CONTINENTAL 650 EXHAUST IDLE",
    location: "Highland Ridge Lookout",
    cameraSetup: "BMPCC 6K Pro · 50mm T2.1 Cine",
    gradeProfile: "Warm Dusk Tungsten & Metallic Chrome",
    palette: ["#2b2d42", "#8d99ae", "#edf2f4", "#ef233c", "#d90429"],
    description:
      "Vertical locked-off take showcasing metal textures, twilight sky gradients, and exhaust acoustics without any timeline cuts.",
    video: "/single-shots/vertical/singlevideov2.mp4",
    poster: "/single-shots/vertical/singlevideov2.webp",
    technicalDetails: {
      colorSpace: "Blackmagic Design Gen 5",
      gamma: "Extended Video",
      lut: "Warm Dusk Halation v2",
      isoShutter: "ISO 1000 · 1/48s · T2.8",
    },
  },
  {
    id: "graded-v3",
    number: "05",
    total: "05",
    orientation: "vertical",
    aspectRatio: "9:16",
    title: "BACKWATER CANAL RAINDROPS",
    location: "Punnamada Lake, Alleppey",
    cameraSetup: "Sony FX6 · 50mm Planar T* 1.4",
    gradeProfile: "Muted Teal Monsoon Atmosphere",
    palette: ["#003049", "#d62828", "#fdf0d5", "#669bbc", "#003049"],
    description:
      "Uninterrupted static vertical framing capturing rain drops striking glass-calm water. Highlights deep shadow retention and natural water specular separation.",
    video: "/single-shots/vertical/singlevideov3.mp4",
    poster: "/single-shots/vertical/singlevideov3.webp",
    technicalDetails: {
      colorSpace: "Sony S-Gamut3",
      gamma: "S-Log3",
      lut: "Monsoon Water Teal v1",
      isoShutter: "ISO 800 · 1/50s · f/2.8",
    },
  },
];

// 4. Captured Stills (Stored in /public/captured-stills/horizontal and /vertical)
export const CAPTURED_STILLS: CapturedStill[] = [
  // Horizontal Stills
  {
    id: "still-h1",
    number: "01",
    total: "06",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "THE RIDGE AT DAWN",
    location: "Western Ghats Ridge, Vagamon",
    focalLength: "35mm Anamorphic",
    aperture: "f/2.8",
    camera: "Full Frame Cinema Camera",
    filmEmulation: "Kodachrome 64 Tone",
    description:
      "A solitary traveler framed against cascading monsoon cloud seas at sunrise. Captured in high dynamic range with natural edge falloff.",
    image: "/captured-stills/horizontal/stillimageh1.jpg",
    category: "Cinematic Mountain Landscapes",
  },
  {
    id: "still-h2",
    number: "02",
    total: "06",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "BRASS & VOLUMETRIC STEAM",
    location: "Old Town Heritage Roastery",
    focalLength: "85mm Macro",
    aperture: "f/1.8",
    camera: "Sony Cine Setup",
    filmEmulation: "Warm Portra 400 Curve",
    description:
      "Volumetric shafts of morning light illuminating rising steam from South Indian brass filter coffee. Low-key shadow depth with warm golden highlights.",
    image: "/captured-stills/horizontal/stillimageh2.jpg",
    category: "Culinary & Lifestyle Macro",
  },
  {
    id: "still-h3",
    number: "03",
    total: "06",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "NEON REFLECTIONS ON RAIN",
    location: "MG Road, Kochi Night",
    focalLength: "50mm Cinema Prime",
    aperture: "f/1.4",
    camera: "Low-Light Cinema Rig",
    filmEmulation: "CineStill 800T Halation",
    description:
      "Deep nocturnal reflections on slick rainy asphalt. Natural red glow halation around street lamps with rich deep shadow retention.",
    image: "/captured-stills/horizontal/stillimageh3.jpg",
    category: "Urban Film Noir",
  },
  {
    id: "still-h4",
    number: "04",
    total: "06",
    orientation: "horizontal",
    aspectRatio: "16:9",
    title: "MONSOON SILENCE ON WATER",
    location: "Punnamada Lake, Alleppey",
    focalLength: "28mm Wide Cinema",
    aperture: "f/4.0",
    camera: "Full Frame Rig",
    filmEmulation: "Fujichrome Provia 100F",
    description:
      "A traditional wooden canoe suspended on glass-like water beneath brooding monsoon squall clouds. Pristine teal and deep slate-grey separation.",
    image: "/captured-stills/horizontal/stillimageh4.jpg",
    category: "Backwater Atmosphere",
  },
  // Vertical Stills
  {
    id: "still-v1",
    number: "05",
    total: "06",
    orientation: "vertical",
    aspectRatio: "9:16",
    title: "MUNNAR TEA VALLEY EXPEDITION",
    location: "Munnar Highland Trail",
    focalLength: "35mm Cine Prime",
    aperture: "f/2.0",
    camera: "Sony FX3",
    filmEmulation: "Kodak Portra 400 Emerald Tone",
    description:
      "Vertical composition framing the majestic misty tea garden contours with a lone silhouette hiker traversing the dawn slopes.",
    image: "/captured-stills/vertical/stillimagev1.jpg",
    category: "Vertical Mountain Landscapes",
  },
  {
    id: "still-v2",
    number: "06",
    total: "06",
    orientation: "vertical",
    aspectRatio: "9:16",
    title: "FORT KOCHI RAIN LANTERN",
    location: "Heritage Quarter, Fort Kochi",
    focalLength: "50mm Anamorphic",
    aperture: "f/1.8",
    camera: "Blackmagic Pocket 6K Pro",
    filmEmulation: "Nocturne CineStill 800T",
    description:
      "Monsoon night rain reflections caught under colonial street lamps. Rich vertical depth of field with cinematic wet road bokeh.",
    image: "/captured-stills/vertical/stillimagev2.jpg",
    category: "Vertical Urban Cinematography",
  },
];
