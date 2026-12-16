import { createToolSlideArtwork } from '../utils/artworkGenerators';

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
export type PortfolioAspect = 'portrait' | 'tall' | 'square' | 'landscape';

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

// 33 Real Portfolio Items: 15 Photos & 3 Videos from rudradeb.vercel.app + 15 Videos from Google Drive
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-01',
    title: 'Kedia Organic — A2 Vedic Ghee',
    category: 'Images',
    subCategory: 'Social Media Creative',
    aspectRatio: 'square',
    thumbnailUrl: '/assets/portfolio/7.jpg',
    mediaUrl: '/assets/portfolio/7.jpg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'High-conversion promotional square creative for Kedia Organic A2 Vedic Cow Ghee featuring bilingual typography, warm culinary staging, and offer hierarchy.',
    year: '2025',
  },
  {
    id: 'pf-02',
    title: 'Kedia Organic — Nostalgic Mango Campaign',
    category: 'Images',
    subCategory: 'Social Media Creative',
    aspectRatio: 'square',
    thumbnailUrl: '/assets/portfolio/16.jpeg',
    mediaUrl: '/assets/portfolio/16.jpeg',
    toolsUsed: ['Adobe Photoshop', 'Adobe Lightroom'],
    description:
      'Story-led seasonal campaign artwork for Kedia Organic pairing sunlit radial bursts with expressive regional Marathi copy and portrait retouching.',
    year: '2025',
  },
  {
    id: 'pf-03',
    title: 'Kedia Organic — Fresh Alphonso Harvest',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'square',
    thumbnailUrl: '/assets/portfolio/17.jpeg',
    mediaUrl: '/assets/portfolio/17.jpeg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'Limited-stock harvest campaign graphic showcasing hand-picked Alphonso mangoes framed in deep orchard green and warm cream.',
    year: '2025',
  },
  {
    id: 'pf-04',
    title: 'Short-Form Retention Reel — Cut 01',
    category: 'Videos',
    subCategory: 'Instagram Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/Vid-3.mp4',
    mediaUrl: '/assets/portfolio/Vid-3.mp4',
    duration: '00:40',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Vertical 9:16 short-form video edit built for high viewer retention with kinetic typography callouts, rhythmic cuts, and balanced sound design.',
    year: '2025',
  },
  {
    id: 'pf-05',
    title: 'Kedia Organic — Farm Produce ₹250 Off',
    category: 'Images',
    subCategory: 'Social Media Creative',
    aspectRatio: 'square',
    thumbnailUrl: '/assets/portfolio/10.png',
    mediaUrl: '/assets/portfolio/10.png',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'High-contrast dark-table produce promotional visual highlighting seasonal coupon codes with crisp visual focus.',
    year: '2025',
  },
  {
    id: 'pf-06',
    title: '2X Your ROAS — Performance Ads Audit',
    category: 'Images',
    subCategory: 'Performance Marketing',
    aspectRatio: 'square',
    thumbnailUrl: '/assets/portfolio/9.png',
    mediaUrl: '/assets/portfolio/9.png',
    toolsUsed: ['Figma', 'Adobe Photoshop'],
    description:
      'Bold dark-mode agency ad graphic pairing oversized display numerals with crimson telemetry linework for Google Ads lead generation.',
    year: '2025',
  },
  {
    id: 'pf-07',
    title: 'David Beckham — Tribute Editorial Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/2.png',
    mediaUrl: '/assets/portfolio/2.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Mixed-media football editorial poster blending halftone stadium photography, layered club eras, bold crimson headline type, and distressed print textures.',
    year: '2024',
  },
  {
    id: 'pf-08',
    title: 'MS Dhoni 07 — Super Kings Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/1.png',
    mediaUrl: '/assets/portfolio/1.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Dramatic cricket key visual with stylized lightning compositing, roaring lion line art, chromatic title treatments, and cinematic billing block typography.',
    year: '2024',
  },
  {
    id: 'pf-09',
    title: 'Kobe Bryant 24 — Legend Tribute Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/3.png',
    mediaUrl: '/assets/portfolio/3.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Championship sports tribute poster combining concentric geometric framing, purple-and-gold tonal balance, and vertical display typography.',
    year: '2024',
  },
  {
    id: 'pf-10',
    title: 'Paris Saint-Germain — Matchday Composite',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/4.png',
    mediaUrl: '/assets/portfolio/4.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Multi-player matchday artwork featuring atmospheric stadium fog, cohesive color grading, holographic sticker details, and editorial print badges.',
    year: '2024',
  },
  {
    id: 'pf-11',
    title: 'LeBron James 23 — King James Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/5.png',
    mediaUrl: '/assets/portfolio/5.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Gritty duotone print-inspired basketball poster with distressed paper edges, bold condensed lettering, and modular player spec cards.',
    year: '2024',
  },
  {
    id: 'pf-12',
    title: 'Kedia Organic — A2 Cow Ghee Story Ad',
    category: 'Images',
    subCategory: 'Social Media Creative',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/6.jpg',
    mediaUrl: '/assets/portfolio/6.jpg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'Vertical 9:16 story & reel cover creative for Kedia Organic balancing lifestyle photography with punchy discount callouts.',
    year: '2025',
  },
  {
    id: 'pf-13',
    title: 'Brand & Retention Motion Edit — Cut 02',
    category: 'Videos',
    subCategory: 'Brand Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/1.webm',
    mediaUrl: '/assets/portfolio/1.webm',
    duration: '01:00',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'One-minute vertical commercial edit structured around pattern interrupts, motion graphics overlays, and high-contrast pacing.',
    year: '2025',
  },
  {
    id: 'pf-14',
    title: 'Muscle Nectar — Whey Protein Story Ad',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/18.jpeg',
    mediaUrl: '/assets/portfolio/18.jpeg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'Performance nutrition story creative for Muscle Nectar featuring basalt rock compositing, clean macro stats, and Trustified certification callouts.',
    year: '2025',
  },
  {
    id: 'pf-15',
    title: 'Muscle Nectar — Build Lean Muscle Creative',
    category: 'Images',
    subCategory: 'Product Branding',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/19.jpeg',
    mediaUrl: '/assets/portfolio/19.jpeg',
    toolsUsed: ['Adobe Photoshop', 'Figma'],
    description:
      'Clean high-impact D2C product showcase for Muscle Nectar Whey Protein engineered for dark-surface social ad placements.',
    year: '2025',
  },
  {
    id: 'pf-16',
    title: 'The Batman — Vengeance Concept Poster',
    category: 'Images',
    subCategory: 'Poster Design',
    aspectRatio: 'portrait',
    thumbnailUrl: '/assets/portfolio/batman.png',
    mediaUrl: '/assets/portfolio/batman.png',
    toolsUsed: ['Adobe Photoshop'],
    description:
      'Theatrical key art composite drenched in noir crimson and amber storm lighting, double-exposure silhouettes, and custom title masking.',
    year: '2024',
  },
  {
    id: 'pf-17',
    title: 'Food Delivery App — Dark UI Mockup',
    category: 'Images',
    subCategory: 'UI & Product Design',
    aspectRatio: 'landscape',
    thumbnailUrl: '/assets/portfolio/phone.png',
    mediaUrl: '/assets/portfolio/phone.png',
    toolsUsed: ['Figma', 'Adobe Photoshop'],
    description:
      'Floating 3D smartphone showcase presenting a dark-mode food ordering interface with warm copper highlights on a minimal spotlight stage.',
    year: '2024',
  },
  {
    id: 'pf-18',
    title: 'Kinetic Storytelling Motion Edit — Cut 03',
    category: 'Videos',
    subCategory: 'Motion Graphics',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/2.webm',
    mediaUrl: '/assets/portfolio/2.webm',
    duration: '01:02',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Narrative vertical video showcase pairing dynamic speed ramps, custom After Effects transitions, and darkroom color grading.',
    year: '2025',
  },
  {
    id: 'pf-19',
    title: 'MenoVeda — Brand Motion Reel',
    category: 'Videos',
    subCategory: 'Brand Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/14GckjAR6le2Md3jVk3OPWIJBHJWfZDrR.jpg',
    mediaUrl: 'https://drive.google.com/file/d/14GckjAR6le2Md3jVk3OPWIJBHJWfZDrR/preview',
    duration: '01:22',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'High-retention 9:16 D2C wellness campaign edit for MenoVeda featuring bold radial sunburst transitions, product callouts, and rhythmic sound design.',
    year: '2025',
  },
  {
    id: 'pf-20',
    title: 'Zeroharm — Magnesium Glycinate Ad',
    category: 'Videos',
    subCategory: 'D2C Product Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1ayKPZ8sRTAFeKKn2TDVqH8q9ZeC2rkqH.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1ayKPZ8sRTAFeKKn2TDVqH8q9ZeC2rkqH/preview',
    duration: '01:00',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Performance supplement commercial edit for Zeroharm Sciences combining crisp studio tabletop visuals, kinetic captions, and benefit callouts.',
    year: '2025',
  },
  {
    id: 'pf-21',
    title: 'Be. — Restful Sleep Narrative Reel',
    category: 'Videos',
    subCategory: 'Brand Story',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1O4vO_sMxQbuBM3SBDoMj937secXidwG2.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1O4vO_sMxQbuBM3SBDoMj937secXidwG2/preview',
    duration: '01:02',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Lightroom'],
    description:
      'Atmospheric wellness storytelling reel for Be. built with organic film grain overlays, calm tonal grading, and minimal kinetic typography.',
    year: '2025',
  },
  {
    id: 'pf-22',
    title: 'Be. — Habit & Health Awareness Reel',
    category: 'Videos',
    subCategory: 'Campaign Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1tzxEH7TWY610XwKFixVB8pHa9vi1MHiz.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1tzxEH7TWY610XwKFixVB8pHa9vi1MHiz/preview',
    duration: '00:42',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Dramatic warm chiaroscuro campaign cut for Be. using tracked motion graphic badges, layered SFX, and sharp visual hooks.',
    year: '2025',
  },
  {
    id: 'pf-23',
    title: 'Corporate AI — Presenter Narrative Edit',
    category: 'Videos',
    subCategory: 'AI Motion Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1udSsyqAq_BkW01QblFCkLsvV1XpZgyIt.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1udSsyqAq_BkW01QblFCkLsvV1XpZgyIt/preview',
    duration: '00:47',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Vertical AI-assisted corporate spokesperson video enhanced with tight B-roll pacing, clean lower thirds, and dynamic framing.',
    year: '2025',
  },
  {
    id: 'pf-24',
    title: 'Ariiston — Studio Sketch Promo',
    category: 'Videos',
    subCategory: 'Brand Promo',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1zSJXXKoak8jn6htpebiQfpsk48aR7MYu.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1zSJXXKoak8jn6htpebiQfpsk48aR7MYu/preview',
    duration: '00:10',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe Lightroom'],
    description:
      'Crisp 10-second vertical visual teaser highlighting tactile artist easel framing, smooth speed ramps, and natural daylight grading.',
    year: '2025',
  },
  {
    id: 'pf-25',
    title: 'Daily Wellness Essentials — D2C Reel',
    category: 'Videos',
    subCategory: 'Instagram Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1lEAXJHLsw5E0ZUhFXd9WACPMXFp9NtMS.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1lEAXJHLsw5E0ZUhFXd9WACPMXFp9NtMS/preview',
    duration: '00:20',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Upbeat coastal lifestyle 9:16 D2C video ad pairing beat-synced movement cuts with bold animated headline captions.',
    year: '2025',
  },
  {
    id: 'pf-26',
    title: 'Aggarwal Entertainment — Music Event Promo',
    category: 'Videos',
    subCategory: 'Event Motion',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1_665F697ru5pkST8x2vUqfpbkQzucoRK.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1_665F697ru5pkST8x2vUqfpbkQzucoRK/preview',
    duration: '00:32',
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro'],
    description:
      'Golden spotlight particle reveal and live event promo reel crafted for Aggarwal Entertainment with theatrical typography and audio hits.',
    year: '2025',
  },
  {
    id: 'pf-27',
    title: 'Real Estate vs Fixed Deposit — Explainer',
    category: 'Videos',
    subCategory: 'Motion Graphics',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1N_byKeUjJsU5dOOy6Uk6bDfvEKRLPE6A.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1N_byKeUjJsU5dOOy6Uk6bDfvEKRLPE6A/preview',
    duration: '00:15',
    toolsUsed: ['Adobe After Effects', 'Figma'],
    description:
      'Minimalist finance explainer reel pairing smooth 2D icon animation, clean editorial typography, and punchy comparison pacing.',
    year: '2025',
  },
  {
    id: 'pf-28',
    title: 'Sangeetham Musical Night — 2025 Recap',
    category: 'Videos',
    subCategory: 'Event Recap',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/12kLVaAD0Ipf9_vJNESg-CPv3GHj9U17u.jpg',
    mediaUrl: 'https://drive.google.com/file/d/12kLVaAD0Ipf9_vJNESg-CPv3GHj9U17u/preview',
    duration: '01:55',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Full concert highlight aftermovie for Sangeetham Musical Night featuring metallic 3D logo reveals, oversized kinetic openers, and crowd energy cuts.',
    year: '2025',
  },
  {
    id: 'pf-29',
    title: 'Rocket Pro — Passive Income Solutions',
    category: 'Videos',
    subCategory: 'Commercial Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1d99NMP-yJWAKewzL3I2AeMZGz5UqZiXK.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1d99NMP-yJWAKewzL3I2AeMZGz5UqZiXK/preview',
    duration: '00:47',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Corporate finance promotional reel packaged for 9:16 social feeds with framed widescreen B-roll, voiceover sync, and crisp brand bars.',
    year: '2025',
  },
  {
    id: 'pf-30',
    title: 'Stress & Sleep Bundle — Wellness Ad',
    category: 'Videos',
    subCategory: 'D2C Product Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1oR0iqeC3kDAWWCi20x7jj4Km0jyr0Ybz.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1oR0iqeC3kDAWWCi20x7jj4Km0jyr0Ybz/preview',
    duration: '00:37',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Moody low-key wellness reel opening on an empathetic sleep hook with soft kinetic captions and smooth narrative pacing.',
    year: '2025',
  },
  {
    id: 'pf-31',
    title: 'Wellness & Conception — Creator Edit',
    category: 'Videos',
    subCategory: 'Creator Reel',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1EAaMXhx601JPUws8Qq85pRzH1KeB6ACb.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1EAaMXhx601JPUws8Qq85pRzH1KeB6ACb/preview',
    duration: '00:32',
    toolsUsed: ['Adobe Premiere Pro'],
    description:
      'Clean talking-head expert testimonial edit crafted with tight breath-cut pacing, natural skin-tone polish, and retention-focused framing.',
    year: '2025',
  },
  {
    id: 'pf-32',
    title: 'Split-Screen Contrast — Animated Reel',
    category: 'Videos',
    subCategory: 'Motion Graphics',
    aspectRatio: 'tall',
    thumbnailUrl: '/assets/portfolio/drive/1RoOtXuR6SuYbDIqqky7oPSJfrxT-o1Pg.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1RoOtXuR6SuYbDIqqky7oPSJfrxT-o1Pg/preview',
    duration: '00:11',
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro'],
    description:
      'Stylized monochrome-to-color split-screen animated vignette combining textured editorial art direction with crisp transition timing.',
    year: '2026',
  },
  {
    id: 'pf-33',
    title: 'YouTube Explainer — Blueprint Grid Edit',
    category: 'Videos',
    subCategory: 'YouTube Edit',
    aspectRatio: 'landscape',
    thumbnailUrl: '/assets/portfolio/drive/1HWTA54CP9mMD0oXvlIPyyRwGcYW_js6u.jpg',
    mediaUrl: 'https://drive.google.com/file/d/1HWTA54CP9mMD0oXvlIPyyRwGcYW_js6u/preview',
    duration: '00:46',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'Widescreen 16:9 YouTube explainer production featuring clean studio subject keying over an architectural blueprint grid with motion callouts.',
    year: '2025',
  },
];
