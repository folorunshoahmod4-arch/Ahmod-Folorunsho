export type ProjectCategory =
  | 'All'
  | 'AI Drama Ads'
  | 'Brand Campaigns'
  | 'Motion & Direct Response'
  | 'AI Podcast';

export interface VideoProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  driveFileId: string;
  thumbnail: string;
  aspectRatio: '9:16';
  fileSizeLabel: string;
  year: string;
  summary: string;
  marketingAngle: string;
  deliverables: string[];
  featured?: boolean;
}

export interface BrandExperience {
  name: string;
  status: 'Current Partner' | 'Past Client' | 'Featured Production';
  role: string;
  summary: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export const CREATOR_PROFILE = {
  fullName: 'Ahmod Folorunsho',
  shortName: 'Ahmod',
  headline: 'AI Video Creator, Drama Ads Director & Motion Graphics Designer',
  heroHeadline: 'AI video ads built to stop the scroll and convert.',
  heroSubheadline:
    'I direct AI drama commercials, branded spokesperson reels, and kinetic motion graphics with real marketing instincts—understanding what audiences react to and adapting scripts fast.',
  bioParagraphs: [
    'I am Ahmod Folorunsho, an AI video creator, AI drama ads director, and AI motion graphics designer focused on vertical, performance-ready storytelling.',
    'Great AI visuals mean nothing if people swipe past in two seconds. My work starts with marketing psychology—identifying the emotional hook, structuring the narrative beat by beat, and adapting scripts rapidly so every frame earns attention and drives action.',
    'From relatable household drama commercials to custom-branded AI podcast studios for growing teams, I turn raw concepts into polished productions ready for paid social and organic growth.',
  ],
  avatarCrop: './assets/ahmod-profile.png',
  studioPortrait:
    './assets/aistudio/file_000000007da08210aee2de3e7a2f18fb_2a837b8c.png',
  driveFolderUrl:
    'https://drive.google.com/drive/folders/1oRP8uHxXDiDw3hWYrxycW7CtxhNtVmh2',
  contacts: {
    primaryEmail: 'ahmodfolorunsho77@gmail.com',
    secondaryEmail: 'ahmodfolorunsho910@gmail.com',
    whatsappDisplay: '+234 903 757 2657',
    whatsappDigits: '2349037572657',
    xUrl: 'https://x.com/ahmod1000',
    xHandle: '@ahmod1000',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61575414860806',
  },
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI Drama Ads',
  'Brand Campaigns',
  'Motion & Direct Response',
  'AI Podcast',
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'ninja-blender-drama',
    title: 'Kitchen Drama: Ninja Blender Spot',
    client: 'Ninja Blender Spec',
    category: 'AI Drama Ads',
    driveFileId: '1xtSMu3KkYEKbN6j3pEzCg8eSouojMJd3',
    thumbnail: './assets/samples/ninja-blender.jpg',
    aspectRatio: '9:16',
    fileSizeLabel: '172 MB Master',
    year: '2026',
    summary:
      'A relatable, high-retention AI drama commercial set in a contemporary living space, turning an everyday household moment into a compelling product reveal.',
    marketingAngle:
      'Opens with immediate human tension and cultural authenticity rather than a generic product shot—keeping viewers locked in until the blender payoff.',
    deliverables: ['Story & Script Adaptation', 'AI Character Direction', 'Voice & Sound Design'],
    featured: true,
  },
  {
    id: 'illtip-job-hunting',
    title: "i'llTip — Branded AI Podcast Campaign",
    client: "i'llTip",
    category: 'Brand Campaigns',
    driveFileId: '1mXWj7xnCEArMgsDrAbMPRutVOuBB3wc0',
    thumbnail: './assets/samples/illtip.jpg',
    aspectRatio: '9:16',
    fileSizeLabel: '57.9 MB Master',
    year: '2026',
    summary:
      "Full brand-consistent studio podcast production for i'llTip's Job Hunting platform—featuring custom branded wardrobe, studio wall signage, and natural host delivery.",
    marketingAngle:
      'Borrows the credibility of a studio podcast interview to position a career platform as trustworthy, approachable, and authoritative.',
    deliverables: ['Custom Branded AI Set', 'Wardrobe & Logo Integration', 'Broadcast Audio Polish'],
  },
  {
    id: 'alve-studio-production',
    title: 'Alve Studio — AI Spokesperson Reel',
    client: 'Alve Studio',
    category: 'Brand Campaigns',
    driveFileId: '1n5fuV4ojBFNmJLOGFgCH_lbp_y1Do9-Z',
    thumbnail: './assets/samples/alve-studio.jpg',
    aspectRatio: '9:16',
    fileSizeLabel: '8.5 MB Social Cut',
    year: '2026',
    summary:
      'Expressive AI spokesperson production crafted for Alve Studio, pairing natural studio hand gestures with tight, persuasive ad pacing.',
    marketingAngle:
      'Delivers founder-style authority on camera without reshoots, allowing rapid script testing across multiple hooks for paid campaigns.',
    deliverables: ['AI Spokesperson Synthesis', 'Gesture & Lip-Sync Direction', '9:16 Paid Social Export'],
  },
  {
    id: 'digital-ad-planet',
    title: 'Digital Ad Planet — Motion-Captioned Ad',
    client: 'Digital Ad Planet',
    category: 'Motion & Direct Response',
    driveFileId: '131lxumiCoPWhbc13OjRtxydU3Qj8-OZ5',
    thumbnail: './assets/samples/digital-ad-planet.jpg',
    aspectRatio: '9:16',
    fileSizeLabel: '8.1 MB Ad Cut',
    year: '2026',
    summary:
      'Direct-response vertical advert combining a clean studio AI presenter with kinetic word-by-word captions and expressive visual cues.',
    marketingAngle:
      'Engineered for sound-off mobile feeds—bold motion captions and visual punctuation hold attention from frame one to the call to action.',
    deliverables: ['AI Presenter Production', 'Kinetic Motion Captions', 'Direct-Response Pacing'],
  },
  {
    id: 'personal-ai-podcast',
    title: 'The Studio Session — AI Talking Podcast',
    client: 'Personal Showcase',
    category: 'AI Podcast',
    driveFileId: '1NcYdsDq7WumK_nY7xQuAfS6YvIvy01jS',
    thumbnail: './assets/samples/ai-podcast.jpg',
    aspectRatio: '9:16',
    fileSizeLabel: '19.1 MB Master',
    year: '2026',
    summary:
      'Signature personal AI talking podcast showcase filmed inside a warm tungsten creator studio—demonstrating subtle facial realism, eye contact, and depth of field.',
    marketingAngle:
      'Proves how personal brands and executives can scale consistent, cinema-grade video presence without spending hours on set.',
    deliverables: ['Personal Digital Twin', 'Warm Studio Lighting Look', 'Voice-to-Video Direction'],
  },
];

export const BRAND_EXPERIENCE: BrandExperience[] = [
  {
    name: 'Rango Hub',
    status: 'Current Partner',
    role: 'Ongoing AI Video & Ad Production',
    summary:
      'Currently collaborating on audience-focused AI video creatives, agile script iterations, and scroll-stopping campaign visuals.',
  },
  {
    name: 'Alve Studio',
    status: 'Past Client',
    role: 'AI Spokesperson & Brand Video',
    summary:
      'Produced studio-grade vertical spokesperson content tailored for modern digital brand positioning and social reach.',
  },
  {
    name: "i'llTip",
    status: 'Past Client',
    role: 'Branded AI Podcast Series',
    summary:
      'Built a custom branded studio environment—matching cap, shirt, and backdrop signage—for high-trust job hunting campaigns.',
  },
  {
    name: 'Digital Ad Planet',
    status: 'Featured Production',
    role: 'Direct-Response Motion Advert',
    summary:
      'Delivered a fast-paced vertical advert blending AI presenter delivery with bold retention captions and motion graphics.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'AI Drama Ads',
    description:
      'Story-first commercial spots built around relatable tension, expressive characters, and clear product payoffs that outperform traditional banner ads.',
    outcome: 'Built for scroll-stopping retention and emotional recall.',
  },
  {
    number: '02.',
    title: 'Branded AI Studios & Spokespersons',
    description:
      'Custom podcast sets, logo-matched wardrobe, and realistic presenters tailored specifically to your brand colors, voice, and target demographic.',
    outcome: 'Consistent studio presence with zero physical shoot delays.',
  },
  {
    number: '03.',
    title: 'AI Motion Graphics & Captioned Ads',
    description:
      'Kinetic typography, visual beats, and dynamic motion overlays paced specifically for mobile-first Reels, TikTok, Shorts, and Meta campaigns.',
    outcome: 'Designed to keep sound-off viewers watching to the CTA.',
  },
  {
    number: '04.',
    title: 'Marketing Strategy & Fast Script Adaptation',
    description:
      'Rapid hook variations, audience-aligned messaging, and nimble script pivots whenever you need fresh angles for testing or new product pushes.',
    outcome: 'Faster creative testing cycles grounded in buyer psychology.',
  },
];
