import {
  createEditorialArtwork,
  createToolSlideArtwork,
} from '../utils/artworkGenerators';

export interface ProfileData {
  name: string;
  wordmark: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  birthday: string;
  birthdayShort: string;
  availability: string;
  bio: string;
  portraitUrl: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey: 'palette' | 'film' | 'layers' | 'image';
}

export interface ToolItem {
  id: string;
  name: string;
  monogram: string;
  role: string;
  summary: string;
  workflowDetails: string;
  deliverables: string[];
  slideImageUrl: string;
  accentColor: string;
}

export interface ClientItem {
  id: string;
  name: string;
  logoUrl: string;
  category: string;
  monogram: string;
  website: string;
  websiteLabel: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  degree: string;
  score: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  summary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
  note: string;
}

export type PortfolioCategory = 'Images' | 'Videos';
export type PortfolioAspect = 'portrait' | 'square' | 'landscape';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  subCategory: string;
  aspectRatio: PortfolioAspect;
  thumbnailUrl: string;
  mediaUrl: string;
  duration?: string;
  toolsUsed: string[];
  description: string;
  year: string;
}

export const PROFILE: ProfileData = {
  name: 'Rudradeb Sinha Roy',
  wordmark: 'Rudradeb.',
  role: 'Graphic Designer & Video Editor',
  location: 'LakeTown, Kolkata, WB, India',
  email: 'rudradeb2002@gmail.com',
  phone: '+91 9046283978',
  birthday: 'March 3, 2002',
  birthdayShort: 'Born Mar 03, 2002 · Kolkata, IN',
  availability: 'Available for Freelance',
  bio: "I'm Rudradeb, a graphic designer and video editor weaving visual stories from Kolkata, India. My passion lies in crafting visuals that are not only striking, but communicate your brand's message with clarity and punch — from bold logos, posters, and social media campaigns to high-retention short-form reels and motion edits.",
  portraitUrl: '/src/assets/images/rudradeb_studio_portrait_1797319982319.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'product-branding',
    index: '01',
    title: 'Product Branding',
    description:
      'Building cohesive visual identities for products and services through logos, typography, color systems, and packaging.',
    iconKey: 'palette',
  },
  {
    id: 'short-video-editing',
    index: '02',
    title: 'Short Video Editing',
    description:
      'Crafting high-retention short-form edits, rhythmic cuts, motion graphics, and color grades for Instagram Reels and YouTube Shorts.',
    iconKey: 'film',
  },
  {
    id: 'social-media-post',
    index: '03',
    title: 'Social Media Post',
    description:
      'Designing scroll-stopping carousels, promotional posters, thumbnails, and animated graphics tailored for Instagram and YouTube.',
    iconKey: 'layers',
  },
  {
    id: 'photography',
    index: '04',
    title: 'Photography',
    description:
      'Capturing expressive commercial, product, and lifestyle imagery that tells a story and elevates brand presence.',
    iconKey: 'image',
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    monogram: 'Ps',
    role: 'Compositing & Key Visuals',
    summary:
      'Compositing, key visuals, commercial product retouching, and generative-assisted layout design.',
    workflowDetails:
      'My primary canvas for commercial key visuals, product retouching, poster typography lockups, and high-CTR YouTube thumbnails. I work non-destructively with smart objects, frequency separation, and custom halftone/grain stacks.',
    deliverables: ['Key Visuals', 'Packaging Mockups', 'Poster Art', 'YouTube Thumbnails'],
    accentColor: '#e50914',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'Ps',
      name: 'Adobe Photoshop',
      role: 'Compositing & Retouching',
      accent: '#e50914',
      bg1: '#000000',
      bg2: '#1a0608',
    }),
  },
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    monogram: 'Pr',
    role: 'Timeline Editing & Sound',
    summary:
      'Timeline editing, pacing, sound design, and multi-format delivery for short- and long-form video.',
    workflowDetails:
      'Where every narrative finds its rhythm. I build tight, beat-matched timelines with layered sound design, Lumetri color pipelines, and aspect-aware exports tailored for 9:16 Reels, Shorts, and 16:9 commercial films.',
    deliverables: ['Instagram Reels', 'YouTube Shorts', 'Brand Films', 'Sound Design'],
    accentColor: '#831010',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'Pr',
      name: 'Adobe Premiere Pro',
      role: 'Pacing & Multi-Format Edit',
      accent: '#ff4d55',
      bg1: '#0a0808',
      bg2: '#260808',
    }),
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    monogram: 'Ae',
    role: 'Motion & Kinetic Type',
    summary:
      'Motion graphics, kinetic typography, title sequences, visual effects, and animated social assets.',
    workflowDetails:
      'Used alongside Premiere via Dynamic Link for custom speed-graph transitions, kinetic typography, UI callouts, logo stingers, and clean compositing that lifts viewer retention in the first 3 seconds.',
    deliverables: ['Kinetic Typography', 'Logo Stingers', 'VFX Transitions', 'Animated Posts'],
    accentColor: '#e50914',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'Ae',
      name: 'Adobe After Effects',
      role: 'Motion Graphics & VFX',
      accent: '#e50914',
      bg1: '#0d0b0b',
      bg2: '#1f1a1a',
    }),
  },
  {
    id: 'lightroom',
    name: 'Adobe Lightroom',
    monogram: 'Lr',
    role: 'Editorial Color Grading',
    summary:
      'Consistent color grading, RAW photo processing, and editorial tonal workflows.',
    workflowDetails:
      'My darkroom for product and lifestyle shoots. I craft cohesive tonal curves, deep obsidian-crimson contrast, and custom LUT-matched presets so stills and motion assets feel cut from the same film stock.',
    deliverables: ['RAW Grading', 'Product Catalogs', 'Custom Presets', 'Tonal Consistency'],
    accentColor: '#831010',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'Lr',
      name: 'Adobe Lightroom',
      role: 'RAW Color & Tonal Grade',
      accent: '#ff4d55',
      bg1: '#000000',
      bg2: '#200707',
    }),
  },
  {
    id: 'figma',
    name: 'Figma',
    monogram: 'Fg',
    role: 'Brand & Social Systems',
    summary:
      'UI layouts, brand design systems, social templates, and collaborative client review boards.',
    workflowDetails:
      'Used to architect reusable Instagram carousel grids, brand guidelines, packaging typography specs, and real-time moodboards so clients can review concepts and leave frame-accurate feedback.',
    deliverables: ['Carousel Systems', 'Brand Guidelines', 'Pitch Decks', 'Design Tokens'],
    accentColor: '#e50914',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'Fg',
      name: 'Figma',
      role: 'Systems & Social Grids',
      accent: '#e50914',
      bg1: '#141111',
      bg2: '#2a090a',
    }),
  },
  {
    id: 'notion',
    name: 'Notion',
    monogram: 'No',
    role: 'Production Pipelines',
    summary:
      'Project pipelines, client briefs, content calendars, and creative production tracking.',
    workflowDetails:
      'Keeps freelance sprints and multi-deliverable campaigns predictable. Every client engagement gets a clean tracker covering brief intake, rough cuts, revision rounds, and final asset handoff.',
    deliverables: ['Creative Briefs', 'Content Calendars', 'Revision Logs', 'Asset Portals'],
    accentColor: '#564d4d',
    slideImageUrl: createToolSlideArtwork({
      monogram: 'No',
      name: 'Notion',
      role: 'Pipelines & Briefs',
      accent: '#ffffff',
      bg1: '#000000',
      bg2: '#211d1d',
    }),
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: 'client-van-heusen',
    name: 'Van Heusen',
    category: 'Apparel & Fashion',
    monogram: 'VH',
    logoUrl: '/assets/clients/van_heusen.png',
    website: 'https://vanheusenindia.abfrl.in/',
    websiteLabel: 'vanheusenindia.abfrl.in',
  },
  {
    id: 'client-muscle-nectar',
    name: 'Muscle Nectar',
    category: 'Sports Nutrition',
    monogram: 'MN',
    logoUrl: '/assets/clients/musclenectar.png',
    website: 'https://musclenectar.com/',
    websiteLabel: 'musclenectar.com',
  },
  {
    id: 'client-rabitat',
    name: 'Rabitat',
    category: 'Kids & Lifestyle',
    monogram: 'RB',
    logoUrl: '/assets/clients/rabitat.png',
    website: 'https://www.rabitat.com/',
    websiteLabel: 'rabitat.com',
  },
  {
    id: 'client-cosmic-media',
    name: 'Cosmic Media',
    category: 'Digital Media',
    monogram: 'CM',
    logoUrl: '/assets/clients/cosmic_media.png',
    website: 'http://cosmicmedia.in/',
    websiteLabel: 'cosmicmedia.in',
  },
  {
    id: 'client-aravi-organic',
    name: 'Aravi Organic',
    category: 'Organic Skincare',
    monogram: 'AO',
    logoUrl: '/assets/clients/aravi.png',
    website: 'https://araviorganic.com/',
    websiteLabel: 'araviorganic.com',
  },
  {
    id: 'client-kedia-organic',
    name: 'Kedia Organic',
    category: 'Agro & Organic Farms',
    monogram: 'KO',
    logoUrl: '/assets/clients/kedia.png',
    website: 'https://www.kediaorganic.com/',
    websiteLabel: 'kediaorganic.com',
  },
  {
    id: 'client-your-muscle-shop',
    name: 'Your Muscle Shop',
    category: 'Fitness Supplements',
    monogram: 'YM',
    logoUrl: '/assets/clients/yms.png',
    website: 'https://www.yourmuscleshop.to/',
    websiteLabel: 'yourmuscleshop.to',
  },
  {
    id: 'client-duze',
    name: 'DUZE Essentials',
    category: 'Lifestyle Essentials',
    monogram: 'DZ',
    logoUrl: '/assets/clients/duze.png',
    website: 'https://www.amazon.in/stores/DUZE/page/3A31EDF3-3029-4869-9E10-A06FA1BE5E9C',
    websiteLabel: 'amazon.in/stores/DUZE',
  },
  {
    id: 'client-afeias',
    name: 'AFEIAS',
    category: 'EdTech & Civil Services',
    monogram: 'AF',
    logoUrl: '/assets/clients/afeias.png',
    website: 'https://www.afeias.com/',
    websiteLabel: 'afeias.com',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-aot',
    institution: 'Academy of Technology',
    period: '2020 — 2024',
    degree: 'B.Tech in Computer Science and Business System',
    score: '8.4 CGPA',
  },
  {
    id: 'edu-hs',
    institution: 'Champadanga High School',
    period: '2018 — 2020',
    degree: 'Higher Secondary Exam (WBCHSE)',
    score: '84.6%',
  },
  {
    id: 'edu-sec',
    institution: 'Champadanga High School',
    period: '2013 — 2018',
    degree: 'Secondary Exam (WBCHSE)',
    score: '82.4%',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-freelance-video',
    role: 'Freelance Video Editor',
    period: '2025 — Present',
    summary:
      'Independent short-form and commercial video editing, motion graphics, and color grading for diverse brands and creators.',
  },
  {
    id: 'exp-cosmic-media',
    role: 'Video Editor at Cosmic Media',
    period: '2024 — 2025',
    summary:
      'Produced and edited high-engagement digital videos and social media campaigns at Cosmic Media.',
  },
  {
    id: 'exp-freelance-design',
    role: 'Freelance Graphic Designer',
    period: '2022 — 2024',
    summary:
      'Delivered product branding, promotional banners, posters, and social media creatives for multiple client brands.',
  },
  {
    id: 'exp-wakeup-startup',
    role: 'Creative Intern at Wakeup Startup',
    period: '2020 — 2021',
    summary:
      'Supported brand visual assets, campaign graphics, and foundational design workflows during creative internship.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'skill-graphic-design',
    name: 'Graphic Design',
    level: 85,
    note: 'Brand identities, packaging, posters & social campaigns',
  },
  {
    id: 'skill-video-editing',
    name: 'Video Editing',
    level: 80,
    note: 'Short-form Reels, YouTube Shorts, pacing & kinetic motion',
  },
  {
    id: 'skill-colour-grading',
    name: 'Colour Grading',
    level: 85,
    note: 'Cinematic LUT workflows, RAW tonal polish & darkroom looks',
  },
  {
    id: 'skill-story-telling',
    name: 'Story Telling',
    level: 85,
    note: 'Visual pacing, narrative hooks & brand-first emotional arcs',
  },
];

// 16 Portfolio Items: 10 Images + 6 Videos
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // --- 10 IMAGES ---
  {
    id: 'img-01',
    title: 'AURA Darjeeling Cold-Brew Packaging',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'landscape',
    thumbnailUrl: '/src/assets/images/brand_darjeeling_coffee_1797319983756.jpg',
    mediaUrl: '/src/assets/images/brand_darjeeling_coffee_1797319983756.jpg',
    toolsUsed: ['Adobe Photoshop', 'Figma', 'Adobe Lightroom'],
    description:
      'End-to-end visual identity and tactile tin & pouch packaging suite for an artisanal single-origin Darjeeling cold-brew and coffee roaster.',
    year: '2025',
  },
  {
    id: 'img-02',
    title: 'Contemporary Form & Grid Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/src/assets/images/poster_kolkata_design_1797319985555.jpg',
    mediaUrl: '/src/assets/images/poster_kolkata_design_1797319985555.jpg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'Swiss-grid exhibition poster series pairing warm terracotta amber geometry with crisp modernist typography for a contemporary Kolkata design showcase.',
    year: '2025',
  },
  {
    id: 'img-03',
    title: 'VOLUTE Reference Studio Headphones',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'square',
    thumbnailUrl: '/src/assets/images/brand_studio_audio_1797319986112.jpg',
    mediaUrl: '/src/assets/images/brand_studio_audio_1797319986112.jpg',
    toolsUsed: ['Adobe Photoshop', 'Adobe Lightroom'],
    description:
      'Commercial launch key visual and lighting retouching for matte obsidian reference studio headphones set on raw travertine and basalt.',
    year: '2025',
  },
  {
    id: 'img-04',
    title: 'Monsoon Vinyl Festival Key Visual',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: createEditorialArtwork({
      width: 800,
      height: 1060,
      bg1: '#000000',
      bg2: '#2d0606',
      accent: '#e50914',
      secondary: '#831010',
      title: 'MONSOON VINYL',
      subtitle: 'KOLKATA SOUND ARCHIVE · 2025',
      code: 'POSTER 04',
      motif: 'rings',
    }),
    mediaUrl: createEditorialArtwork({
      width: 800,
      height: 1060,
      bg1: '#000000',
      bg2: '#2d0606',
      accent: '#e50914',
      secondary: '#831010',
      title: 'MONSOON VINYL',
      subtitle: 'KOLKATA SOUND ARCHIVE · 2025',
      code: 'POSTER 04',
      motif: 'rings',
    }),
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'High-contrast vinyl listening festival poster blending concentric acoustic motifs with bold crimson-and-obsidian print ink palettes.',
    year: '2025',
  },
  {
    id: 'img-05',
    title: 'Kala Botanica Skincare Launch Grid',
    category: 'Images',
    subCategory: 'Social Media',
    aspectRatio: 'square',
    thumbnailUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#0a0909',
      bg2: '#241e1e',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'KALA BOTANICA',
      subtitle: 'INSTAGRAM CAROUSEL SYSTEM',
      code: 'SOCIAL 05',
      motif: 'grid',
    }),
    mediaUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#0a0909',
      bg2: '#241e1e',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'KALA BOTANICA',
      subtitle: 'INSTAGRAM CAROUSEL SYSTEM',
      code: 'SOCIAL 05',
      motif: 'grid',
    }),
    toolsUsed: ['Figma', 'Adobe Photoshop', 'Adobe Lightroom'],
    description:
      'Modular 9-tile Instagram launch campaign and swipe-through educational carousels crafted for an organic Indian skincare label.',
    year: '2024',
  },
  {
    id: 'img-06',
    title: 'Salt Lake Espresso Co. Brand System',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'landscape',
    thumbnailUrl: createEditorialArtwork({
      width: 1120,
      height: 820,
      bg1: '#000000',
      bg2: '#2b0909',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'SALT LAKE ESPRESSO',
      subtitle: 'LOGOTYPE · PACKAGING · SIGNAGE',
      code: 'BRAND 06',
      motif: 'blocks',
    }),
    mediaUrl: createEditorialArtwork({
      width: 1120,
      height: 820,
      bg1: '#000000',
      bg2: '#2b0909',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'SALT LAKE ESPRESSO',
      subtitle: 'LOGOTYPE · PACKAGING · SIGNAGE',
      code: 'BRAND 06',
      motif: 'blocks',
    }),
    toolsUsed: ['Figma', 'Adobe Photoshop'],
    description:
      'Complete café identity spanning geometric cup sleeves, menu typography, loyalty cards, and bold editorial photography guidelines.',
    year: '2024',
  },
  {
    id: 'img-07',
    title: 'Creator Studio High-CTR Thumbnail Series',
    category: 'Images',
    subCategory: 'Social Media',
    aspectRatio: 'landscape',
    thumbnailUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#0d0b0b',
      bg2: '#330808',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'HIGH-CTR THUMBNAILS',
      subtitle: 'YOUTUBE COMPOSITING PACK',
      code: 'SOCIAL 07',
      motif: 'frames',
    }),
    mediaUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#0d0b0b',
      bg2: '#330808',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'HIGH-CTR THUMBNAILS',
      subtitle: 'YOUTUBE COMPOSITING PACK',
      code: 'SOCIAL 07',
      motif: 'frames',
    }),
    toolsUsed: ['Adobe Photoshop', 'Adobe Lightroom'],
    description:
      'Expressive lighting composites and focal-point hierarchy crafted for tech and storytelling YouTube channels to maximize click-through rates.',
    year: '2024',
  },
  {
    id: 'img-08',
    title: 'Hooghly Golden Hour Editorial Series',
    category: 'Images',
    subCategory: 'Photography',
    aspectRatio: 'portrait',
    thumbnailUrl: createEditorialArtwork({
      width: 800,
      height: 1060,
      bg1: '#000000',
      bg2: '#3a0808',
      accent: '#e50914',
      secondary: '#831010',
      title: 'HOOGHLY DUSK',
      subtitle: 'RAW EDITORIAL PHOTOGRAPHY',
      code: 'PHOTO 08',
      motif: 'waves',
    }),
    mediaUrl: createEditorialArtwork({
      width: 800,
      height: 1060,
      bg1: '#000000',
      bg2: '#3a0808',
      accent: '#e50914',
      secondary: '#831010',
      title: 'HOOGHLY DUSK',
      subtitle: 'RAW EDITORIAL PHOTOGRAPHY',
      code: 'PHOTO 08',
      motif: 'waves',
    }),
    toolsUsed: ['Adobe Lightroom', 'Adobe Photoshop'],
    description:
      'Documentary waterfront light study along the Hooghly riverbanks graded with deep obsidian shadows and dramatic crimson-lit highlights.',
    year: '2024',
  },
  {
    id: 'img-09',
    title: 'Prism Architecture Monograph Spread',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'square',
    thumbnailUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#0b0a0a',
      bg2: '#231f1f',
      accent: '#ffffff',
      secondary: '#e50914',
      title: 'PRISM MONOGRAPH',
      subtitle: 'EDITORIAL PRINT & GRID STUDY',
      code: 'PRINT 09',
      motif: 'prism',
    }),
    mediaUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#0b0a0a',
      bg2: '#231f1f',
      accent: '#ffffff',
      secondary: '#e50914',
      title: 'PRISM MONOGRAPH',
      subtitle: 'EDITORIAL PRINT & GRID STUDY',
      code: 'PRINT 09',
      motif: 'prism',
    }),
    toolsUsed: ['Figma', 'Adobe Photoshop'],
    description:
      'Editorial layout and geometric cover artwork exploring architectural symmetry, typographic rhythm, and crisp tonal hierarchy.',
    year: '2023',
  },
  {
    id: 'img-10',
    title: 'D2C Festive Drop Social Campaign',
    category: 'Images',
    subCategory: 'Social Media',
    aspectRatio: 'square',
    thumbnailUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#000000',
      bg2: '#420909',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'FESTIVE DROP 24',
      subtitle: 'PROMOTIONAL SOCIAL SUITE',
      code: 'SOCIAL 10',
      motif: 'grid',
    }),
    mediaUrl: createEditorialArtwork({
      width: 900,
      height: 900,
      bg1: '#000000',
      bg2: '#420909',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'FESTIVE DROP 24',
      subtitle: 'PROMOTIONAL SOCIAL SUITE',
      code: 'SOCIAL 10',
      motif: 'grid',
    }),
    toolsUsed: ['Adobe Photoshop', 'Figma', 'Notion'],
    description:
      'High-conversion Durga Puja & festive launch creatives spanning stories, square carousels, and banner ads for a Kolkata lifestyle brand.',
    year: '2024',
  },

  // --- 6 VIDEOS ---
  {
    id: 'vid-01',
    title: 'College Street Twilight — Streetwear Reel',
    category: 'Videos',
    subCategory: 'Instagram Reel',
    aspectRatio: 'portrait',
    thumbnailUrl: '/src/assets/images/reel_kolkata_nightlife_1797319985606.jpg',
    mediaUrl: '/src/assets/images/reel_kolkata_nightlife_1797319985606.jpg',
    duration: '00:34',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Lightroom'],
    description:
      'Fast-paced 9:16 editorial streetwear reel shot on rain-slicked Kolkata tram tracks, featuring beat-synced speed ramps, kinetic type, and a cinema darkroom grade.',
    year: '2025',
  },
  {
    id: 'vid-02',
    title: 'AERO-X Sneaker Commercial Launch Film',
    category: 'Videos',
    subCategory: 'Brand Commercial',
    aspectRatio: 'landscape',
    thumbnailUrl: '/src/assets/images/video_motion_campaign_1797319985108.jpg',
    mediaUrl: '/src/assets/images/video_motion_campaign_1797319985108.jpg',
    duration: '00:48',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'High-impact 16:9 footwear reveal combining slow-motion water-droplet macros, whip-pan transitions, layered foley, and punchy cinema color contrast.',
    year: '2025',
  },
  {
    id: 'vid-03',
    title: '60-Second Founder Breakdown — YouTube Short',
    category: 'Videos',
    subCategory: 'YouTube Short',
    aspectRatio: 'portrait',
    thumbnailUrl: createEditorialArtwork({
      width: 720,
      height: 1120,
      bg1: '#000000',
      bg2: '#2a0707',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'FOUNDER STORY',
      subtitle: 'HIGH-RETENTION YT SHORT',
      code: '9:16 · 60FPS',
      motif: 'frames',
    }),
    mediaUrl: createEditorialArtwork({
      width: 720,
      height: 1120,
      bg1: '#000000',
      bg2: '#2a0707',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'FOUNDER STORY',
      subtitle: 'HIGH-RETENTION YT SHORT',
      code: '9:16 · 60FPS',
      motif: 'frames',
    }),
    duration: '00:52',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Figma'],
    description:
      'Retention-engineered talking-head edit packed with custom animated charts, visual hooks every 2.5 seconds, clean captions, and subtle whoosh sound design.',
    year: '2025',
  },
  {
    id: 'vid-04',
    title: 'Cosmic Media Showreel Cut — Kinetic Motion',
    category: 'Videos',
    subCategory: 'Motion Graphics',
    aspectRatio: 'landscape',
    thumbnailUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#0c0a0a',
      bg2: '#300909',
      accent: '#e50914',
      secondary: '#831010',
      title: 'COSMIC REEL 2025',
      subtitle: 'KINETIC MOTION & TRANSITIONS',
      code: '16:9 · 24FPS',
      motif: 'waves',
    }),
    mediaUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#0c0a0a',
      bg2: '#300909',
      accent: '#e50914',
      secondary: '#831010',
      title: 'COSMIC REEL 2025',
      subtitle: 'KINETIC MOTION & TRANSITIONS',
      code: '16:9 · 24FPS',
      motif: 'waves',
    }),
    duration: '01:08',
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro'],
    description:
      'Agency highlight montage produced during Cosmic Media, blending expressive typography animations, rhythmic match-cuts, and stylized sound risers.',
    year: '2024',
  },
  {
    id: 'vid-05',
    title: 'Artisan Coffee Pour — Macro Product Reel',
    category: 'Videos',
    subCategory: 'Instagram Reel',
    aspectRatio: 'portrait',
    thumbnailUrl: createEditorialArtwork({
      width: 720,
      height: 1120,
      bg1: '#000000',
      bg2: '#241c1c',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'ROAST & POUR',
      subtitle: 'MACRO PRODUCT REEL · ASMR',
      code: '9:16 · 4K',
      motif: 'rings',
    }),
    mediaUrl: createEditorialArtwork({
      width: 720,
      height: 1120,
      bg1: '#000000',
      bg2: '#241c1c',
      accent: '#e50914',
      secondary: '#ffffff',
      title: 'ROAST & POUR',
      subtitle: 'MACRO PRODUCT REEL · ASMR',
      code: '9:16 · 4K',
      motif: 'rings',
    }),
    duration: '00:26',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe Lightroom'],
    description:
      'Sensory micro-commercial highlighting espresso extraction and pour-over textures with crisp foley pacing and rich high-contrast cinema tones.',
    year: '2025',
  },
  {
    id: 'vid-06',
    title: 'Color Grading Breakdown — Before & After',
    category: 'Videos',
    subCategory: 'Colour Grading',
    aspectRatio: 'landscape',
    thumbnailUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#000000',
      bg2: '#330a0a',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'LOG TO CINEMA',
      subtitle: 'COLOR PIPELINE BREAKDOWN',
      code: '16:9 · 10-BIT',
      motif: 'blocks',
    }),
    mediaUrl: createEditorialArtwork({
      width: 1200,
      height: 675,
      bg1: '#000000',
      bg2: '#330a0a',
      accent: '#e50914',
      secondary: '#564d4d',
      title: 'LOG TO CINEMA',
      subtitle: 'COLOR PIPELINE BREAKDOWN',
      code: '16:9 · 10-BIT',
      motif: 'blocks',
    }),
    duration: '00:41',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Lightroom'],
    description:
      'Side-by-side wipe comparison transforming flat S-Log footage into a cohesive crimson-and-obsidian cinema commercial look.',
    year: '2024',
  },
];
