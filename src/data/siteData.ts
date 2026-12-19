export interface ScriptItem {
  id: string;
  tag: string;
  title: string;
  duration: string;
  client: string;
  excerpt: string;
  scenes: Array<{
    label: string;
    visual: string;
    voiceover: string;
  }>;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: string;
  ratio: '9:16' | '16:9';
  duration: string;
  durationSec: number;
  image?: string;
  imageAlt?: string;
  badgeText?: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'photo' | 'video';
  location: string;
  image: string;
  imageAlt: string;
  note: string;
}

export const BRAND = {
  name: 'Rokon CineCut',
  subtitle: 'Video Editor & Filmmaker',
  email: 'rokoncinecut@gmail.com',
  phoneDisplay: '01XXXXXXXXX',
  whatsappNumber: '8801000000000', // Replace with your active WhatsApp number (no +)
  location: 'Dhaka, Bangladesh',
  avatar: '/src/assets/images/rokon_hero_portrait_1797692252002.jpg',
};

export const CATEGORY_TABS = [
  { id: 'script-writing', label: 'Script Writing' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'explainer-videos', label: 'Explainer Videos' },
  { id: 'saas-animation', label: 'SaaS Animation' },
  { id: 'documentary', label: 'Documentary' },
  { id: 'talking-head', label: 'Talking Head' },
  { id: 'creator-content', label: 'Creator Content' },
  { id: 'promotional-content', label: 'Promotional Content' },
  { id: 'cinematography', label: 'Cinematography' },
  { id: 'graphic-design', label: 'Graphic Design' },
];

export const HERO_METRICS = [
  { id: 'views', value: '4.3M', label: 'Organic Views', icon: 'eye' as const },
  { id: 'commercials', value: '100+', label: 'Commercial Projects', icon: 'clapper' as const },
  { id: 'media', value: '150+', label: 'Media Projects', icon: 'layers' as const },
  { id: 'docs', value: '15+', label: 'Documentaries', icon: 'film' as const },
];

export const PROCESS_CARDS = [
  {
    number: '01',
    title: 'Script Writer',
    quote: '“Every great video starts with a feeling. I turn your idea into a story people remember.”',
    bullets: [
      'Commercial and ad scripts',
      'Documentary and short film stories',
      'Voiceover scripts in Bangla and English',
    ],
    badge: 'Scripts for real brands',
    targetId: 'script-writing',
    icon: 'pen' as const,
    bgImage: undefined,
    featured: true,
  },
  {
    number: '02',
    title: 'Video Editor',
    quote: '“The edit is where a story finds its rhythm and its heartbeat.”',
    bullets: [
      'Reels, ads and documentaries',
      'Sound design and color grading',
      'Motion graphics and explainers',
    ],
    badge: '100+ commercial projects',
    targetId: 'commercial',
    icon: 'scissors' as const,
    bgImage: '/src/assets/images/project_documentary_craft_1797690732589.jpg',
    featured: false,
  },
  {
    number: '03',
    title: 'Cinematographer',
    quote: '“I frame every shot like it matters, because to your audience it does.”',
    bullets: [
      'Product and commercial shoots',
      'Lighting and studio setup',
      'Documentary shooting across Bangladesh',
    ],
    badge: '15+ documentaries',
    targetId: 'cinematography',
    icon: 'camera' as const,
    bgImage: '/src/assets/images/cinematography_studio_setup_1797692255607.jpg',
    featured: false,
  },
  {
    number: '04',
    title: 'Graphic Designer',
    quote: '“Visuals that stop the scroll and make people click.”',
    bullets: [
      'Video thumbnails',
      'Social media creatives',
      'Posters and banners',
    ],
    badge: 'Made for social media',
    targetId: 'graphic-design',
    icon: 'palette' as const,
    bgImage: '/src/assets/images/project_fashion_editorial_1797690732888.jpg',
    featured: false,
  },
];

export const ORGANIZATIONS = [
  {
    name: 'Organic Foods Brand',
    sublabel: 'Commercial Campaigns',
    monogram: 'OF',
  },
  {
    name: 'Community Relief Foundation',
    sublabel: 'Documentary Films',
    monogram: 'CR',
  },
  {
    name: 'Skill Development Institute',
    sublabel: 'Educational Media',
    monogram: 'SD',
  },
];

export const SCRIPT_ITEMS: ScriptItem[] = [
  {
    id: 'script-honey',
    tag: 'কমার্শিয়াল',
    title: 'খাঁটি মধুর প্রোডাক্ট বিজ্ঞাপন',
    duration: '00:45',
    client: 'Organic Food Campaign',
    excerpt: 'ম্যাক্রো পোর শট, রিদমিক সাউন্ড ডিজাইন ও বিশ্বাসযোগ্য বাংলা ভয়েসওভার দিয়ে তৈরি হাই-রিটেনশন অ্যাড স্ক্রিপ্ট।',
    scenes: [
      {
        label: 'দৃশ্য ০১ (০০:০০–০০:০৮) — হুক',
        visual: 'কাঁচের গ্লাসে ধীরে পড়ছে সোনালী মধু। ক্লোজ-আপ ম্যাক্রো শট, ব্যাকলাইটে উজ্জ্বল টেক্সচার।',
        voiceover: 'বাজারে অনেক মধু পাওয়া যায়, কিন্তু খাঁটি মধুর আসল পরিচয় তার ঘ্রাণ আর ঘনত্বে।',
      },
      {
        label: 'দৃশ্য ০২ (০০:০৮–০০:২৮) — গল্প ও প্রমাণ',
        visual: 'দ্রুত মাউন্টেজ কাট—চাক ভাঙা, ল্যাব টেস্ট, সিল করা কাঁচের জার টেবিলে রাখা হচ্ছে।',
        voiceover: 'সরাসরি সংগ্রহ থেকে আপনার টেবিল পর্যন্ত—প্রতিটি ফোঁটায় নেই কোনো কৃত্রিম চিনি বা কেমিক্যাল।',
      },
      {
        label: 'দৃশ্য ০৩ (০০:২৮–০০:৪৫) — কল টু অ্যাকশন',
        visual: 'ব্র্যান্ড প্যাকিং ক্লোজ-আপ, স্ক্রিনে অর্ডার বাটন ও পরিষ্কার এন্ড স্লেট।',
        voiceover: 'পরিবারের প্রতিদিনের সুস্থতার জন্য আজই অর্ডার করুন।',
      },
    ],
  },
  {
    id: 'script-nuts',
    tag: 'কমার্শিয়াল',
    title: 'হানি নাটস স্টোরি অ্যাড',
    duration: '00:35',
    client: 'Lifestyle Snack Brand',
    excerpt: 'ভয়েস ছাড়াও শুধু ভিজ্যুয়াল ক্রাঞ্চ সাউন্ড ও সাবটাইটেল দিয়ে দর্শকের মনোযোগ ধরে রাখার কনসেপ্ট।',
    scenes: [
      {
        label: 'দৃশ্য ০১ (০০:০০–০০:০৬) — ওপেনিং',
        visual: 'টপ-ডাউন ফ্ল্যাটলে। সিরামিক বাটিতে এক মুঠো রোস্টেড কাজু পড়ার স্লো-মোশন।',
        voiceover: '[SFX: ক্রিস্প ক্রাঞ্চ] বিকেলের ছোট্ট ক্ষুধায় স্বাস্থ্যকর কিছু খুঁজছেন?',
      },
      {
        label: 'দৃশ্য ০২ (০০:০৬–০০:২২) — টেক্সচার ও ভ্যারাইটি',
        visual: 'কাজু, কাঠবাদাম ও মধুর মিক্স ক্লোজ-আপ স্পিড র‍্যাম্প ট্রানজিশন।',
        voiceover: 'প্রাকৃতিক মধু আর বাছাই করা বাদামের পারফেক্ট কম্বিনেশন।',
      },
      {
        label: 'দৃশ্য ০৩ (০০:২২–০০:৩৫) — ফিনিশ',
        visual: 'জারের ঢাকনা খোলার সাউন্ড, স্ক্রিনে অফার ও ওয়েবসাইট লিংক।',
        voiceover: 'একবার খেলে বারবার চাইবেন—অর্ডার করুন এখনই।',
      },
    ],
  },
  {
    id: 'script-web',
    tag: 'ওয়েবসাইট ভিডিও',
    title: 'ই-কমার্স ব্র্যান্ড লঞ্চ ভিডিও',
    duration: '01:00',
    client: 'Digital Storefront Launch',
    excerpt: 'নতুন ওয়েবসাইট ও প্রোডাক্ট লাইন দর্শকের সামনে সহজ ও আকর্ষণীয়ভাবে তুলে ধরার ফুল স্ক্রিপ্ট।',
    scenes: [
      {
        label: 'দৃশ্য ০১ (০০:০০–০০:১০) — প্রবলেম',
        visual: 'ফোনে স্ক্রল করতে করতে বিরক্ত ক্রেতার শট, তারপর ক্লিন হোয়াইট ট্রানজিশন।',
        voiceover: 'অনলাইনে মানসম্মত পণ্য খুঁজতে খুঁজতে আর সময় নষ্ট নয়।',
      },
      {
        label: 'দৃশ্য ০২ (০০:১০–০০:৪০) — সমাধান ও UI মোশন',
        visual: 'ওয়েবসাইটের সহজ চেকআউট অ্যানিমেশন, ফাস্ট ডেলিভারি বক্স প্যাকিং ও হাসিমুখে কাস্টমার।',
        voiceover: 'মাত্র তিন ক্লিকে অর্ডার, দ্রুত ডেলিভারি আর শতভাগ অথেনটিক প্রোডাক্টের নিশ্চয়তা।',
      },
      {
        label: 'দৃশ্য ০৩ (০০:৪০–০১:০০) — সমাপ্তি',
        visual: 'লোগো অ্যানিমেশন ও ওয়েবসাইট ইউআরএল স্ক্রিনে স্থির।',
        voiceover: 'আজই ভিজিট করুন এবং আপনার পছন্দের পণ্যটি বেছে নিন।',
      },
    ],
  },
];

export const COMMERCIAL_VIDEOS: VideoItem[] = [
  {
    id: 'comm-honey',
    title: 'Artisan Honey Commercial',
    subtitle: '4.3M organic views',
    role: 'Script · Cinematography · Editing',
    category: 'Commercial',
    ratio: '9:16',
    duration: '00:45',
    durationSec: 45,
    image: '/src/assets/images/commercial_honey_product_1797692252107.jpg',
    imageAlt: 'Golden honey swirling inside clear glass cup in studio commercial lighting',
    description:
      'High-retention vertical product commercial built around macro pour textures, clean natural sound design, and crisp pacing for Facebook Reels and Instagram.',
  },
  {
    id: 'comm-nuts',
    title: 'Roasted Honey Nuts',
    subtitle: 'No-voice commercial focused on visual',
    role: 'Editing · Sound Design · Motion',
    category: 'Commercial',
    ratio: '9:16',
    duration: '00:35',
    durationSec: 35,
    image: '/src/assets/images/commercial_nuts_flatlay_1797692253295.jpg',
    imageAlt: 'Overhead flatlay of roasted golden cashew nuts in ceramic bowl on linen',
    description:
      'A no-voiceover commercial engineered for mute-autoplay feeds using crisp typography callouts, tactile foley effects, and warm daylight grading.',
  },
  {
    id: 'comm-cocoa',
    title: 'Herbal Cocoa Pour',
    subtitle: 'Product commercial',
    role: 'Direction · Lighting · Editing',
    category: 'Commercial',
    ratio: '9:16',
    duration: '00:40',
    durationSec: 40,
    image: '/src/assets/images/commercial_spice_powder_1797692253219.jpg',
    imageAlt: 'Roasted cocoa powder pouring from a white ceramic jar into a glass bowl',
    description:
      'Slow-motion powder texture spot designed for e-commerce conversion campaigns, pairing dynamic pours with clean callout overlays.',
  },
  {
    id: 'comm-dhaka',
    title: 'Midnight Brew Spot',
    subtitle: 'Product commercial',
    role: 'Cinematography · Color Grading',
    category: 'Commercial',
    ratio: '9:16',
    duration: '00:50',
    durationSec: 50,
    image: '/src/assets/images/project_commercial_urban_1797690732459.jpg',
    imageAlt: 'Rain-slicked Dhaka city street at night with warm amber lights',
    description:
      'Nocturnal brand anthem film shot under practical streetlamps in Dhaka with rich contrast grading and rhythmic urban sound design.',
  },
];

export const EXPLAINER_SAAS_ITEMS: VideoItem[] = [
  {
    id: 'saas-1',
    title: 'E-Commerce Checkout Walkthrough',
    subtitle: 'Explainer Video · 2D Motion',
    role: 'Script to Screen, produced by me · Motion Graphics · Sound Design',
    category: 'Explainer Videos',
    ratio: '16:9',
    duration: '01:15',
    durationSec: 75,
    image: '/src/assets/images/hero_cinema_suite_1797690730508.jpg',
    imageAlt: 'Filmmaker working inside editing and motion graphics suite',
    badgeText: 'MOTION GRAPHICS',
    description:
      'Clear UI animation and Bangla voiceover explainer turning a complex multi-step checkout flow into a crisp 75-second onboarding film.',
  },
  {
    id: 'saas-2',
    title: 'SaaS Dashboard Product Demo',
    subtitle: 'SaaS Animation',
    role: 'Script to Screen, produced by me',
    category: 'SaaS Animation',
    ratio: '16:9',
    duration: '00:58',
    durationSec: 58,
    badgeText: 'SAAS ANIMATION',
    description:
      'Smooth camera zoom sequences, kinetic typography, and crisp sound accents crafted for landing page hero demos and investor decks.',
  },
  {
    id: 'saas-3',
    title: 'Creator Course Promo Cut',
    subtitle: 'Talking Head & Promotional Content',
    role: 'Script to Screen, produced by me',
    category: 'Creator Content',
    ratio: '16:9',
    duration: '01:10',
    durationSec: 70,
    image: '/src/assets/images/project_music_stage_1797690732972.jpg',
    imageAlt: 'Performer silhouetted against atmospheric stage lighting',
    badgeText: 'PROMO CUT',
    description:
      'Dynamic multi-cam talking head promo combining crisp lower thirds, b-roll pacing, and balanced audio mastering.',
  },
];

export const DOCUMENTARY_VIDEOS: VideoItem[] = [
  {
    id: 'doc-river',
    title: 'First Light on the River',
    subtitle: 'Community Relief Foundation',
    role: 'Script · Cinematography · Editing · Pre and Post Production',
    category: 'Documentary',
    ratio: '16:9',
    duration: '08:14',
    durationSec: 494,
    image: '/src/assets/images/project_documentary_craft_1797690732589.jpg',
    imageAlt: 'Traditional wooden boat drifting through golden morning mist on river',
    description:
      'An intimate short documentary following early morning boatmen and riverfront families across winter fog, driven by authentic ambient audio.',
  },
  {
    id: 'doc-stage',
    title: 'Voices After Dusk',
    subtitle: 'Independent Music Feature',
    role: 'Script · Cinematography · Editing · Pre and Post Production',
    category: 'Documentary',
    ratio: '16:9',
    duration: '05:40',
    durationSec: 340,
    image: '/src/assets/images/project_music_stage_1797690732972.jpg',
    imageAlt: 'Indie musician framed in warm backlit stage haze',
    description:
      'A behind-the-scenes portrait documenting independent Dhaka musicians preparing for an intimate live acoustic session.',
  },
  {
    id: 'doc-loom',
    title: 'Handwoven Stories',
    subtitle: 'Dhaka Craft Archive',
    role: 'Script to Screen, produced by me',
    category: 'Documentary',
    ratio: '16:9',
    duration: '06:20',
    durationSec: 380,
    badgeText: 'DOCUMENTARY',
    description:
      'Mini-documentary highlighting local textile artisans, natural dye work, and sustainable garment traditions in Dhaka.',
  },
];

export const CINEMATOGRAPHY_GALLERY: GalleryItem[] = [
  {
    id: 'cine-1',
    title: 'Overhead Softbox Tabletop Setup',
    type: 'photo',
    location: 'Dhaka Studio',
    image: '/src/assets/images/cinematography_studio_setup_1797692255607.jpg',
    imageAlt: 'Commercial product shoot lighting setup inside Dhaka studio',
    note: 'Dual LED softboxes rigged over a matte white sweep for organic food jar photography.',
  },
  {
    id: 'cine-2',
    title: 'Location Gimbal Operation',
    type: 'video',
    location: 'Riverfront, Dhaka',
    image: '/src/assets/images/cinematography_bts_outdoor_1797692253715.jpg',
    imageAlt: 'Cinematographer operating camera gimbal outdoors near riverboats',
    note: 'Stabilized outdoor handheld documentary b-roll captured along morning boat traffic.',
  },
  {
    id: 'cine-3',
    title: 'Macro Product Studio Framing',
    type: 'photo',
    location: 'Dhaka Studio',
    image: '/src/assets/images/commercial_honey_product_1797692252107.jpg',
    imageAlt: 'Macro commercial honey lighting frame',
    note: 'Backlit golden glass frame emphasizing liquid clarity and pouring viscosity.',
  },
  {
    id: 'cine-4',
    title: 'Architectural Window Shadow Study',
    type: 'photo',
    location: 'Uttara, Dhaka',
    image: '/src/assets/images/project_fashion_editorial_1797690732888.jpg',
    imageAlt: 'Editorial fashion frame in natural directional window light',
    note: 'Hard afternoon sun balanced with subtle negative fill on raw concrete.',
  },
  {
    id: 'cine-5',
    title: 'Night Street Anamorphic Frame',
    type: 'video',
    location: 'Motijheel, Dhaka',
    image: '/src/assets/images/project_commercial_urban_1797690732459.jpg',
    imageAlt: 'Rainy night street reflection in Dhaka',
    note: 'Practical sodium lamps reflected on rain-soaked asphalt at T2.0.',
  },
  {
    id: 'cine-6',
    title: 'Color Grading & Edit Suite',
    type: 'photo',
    location: 'Rokon CineCut Desk',
    image: '/src/assets/images/hero_cinema_suite_1797690730508.jpg',
    imageAlt: 'Dual reference monitors inside dim grading suite',
    note: 'Calibrated dual-display post-production suite running DaVinci Resolve Studio.',
  },
];

export const SERVICES_LIST = [
  {
    title: 'Commercial & Product Videos',
    desc: 'Ads that make your product the hero.',
    icon: 'clapper' as const,
  },
  {
    title: 'Explainer Videos',
    desc: 'Complex ideas, explained clearly in motion.',
    icon: 'sparkles' as const,
  },
  {
    title: 'Documentary & Storytelling',
    desc: 'Real stories, told with care.',
    icon: 'film' as const,
  },
  {
    title: 'Social Media Reels',
    desc: 'Short, scroll-stopping content for your brand.',
    icon: 'smartphone' as const,
  },
  {
    title: 'Video Editing & Color Grading',
    desc: 'Clean cuts, balanced sound and polished color.',
    icon: 'scissors' as const,
  },
  {
    title: 'Cinematography',
    desc: 'Cinematic shooting with professional lighting.',
    icon: 'video' as const,
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: '2023 – Present',
    role: 'Founder & Lead Video Editor',
    org: 'Rokon CineCut · Dhaka',
    detail: 'Leading end-to-end commercial video production, editing, color grading, and Bangla/English script writing for brands and creators.',
  },
  {
    period: '2021 – 2023',
    role: 'Freelance Cinematographer & Editor',
    org: 'Independent & Agency Projects',
    detail: 'Shot and edited product commercials, documentaries, talking-head series, and event highlights across Bangladesh.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Post-Production',
    items: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sound Design & Mixing'],
  },
  {
    title: 'Production & Camera',
    items: ['Sony Cinema Line', 'Lighting & Softbox Setup', 'Gimbal Stabilization', 'Product Macro Shoots'],
  },
  {
    title: 'Writing & Design',
    items: ['Bangla & English Scripts', 'Commercial Ad Hooks', 'Thumbnail Design', 'Social Media Creatives'],
  },
];

export const WORK_STEPS = [
  { step: '01', title: 'Share Your Idea', desc: 'Send your brief, product details, or reference video via WhatsApp or email.' },
  { step: '02', title: 'Script & Plan', desc: 'We finalize the hook, shot list, pacing, and visual references together.' },
  { step: '03', title: 'Shoot & Edit', desc: 'Clean framing, rhythmic cutting, sound design, and color grading.' },
  { step: '04', title: 'Review & Deliver', desc: 'Fast revisions and final exports in 16:9, 4:5, and 9:16 formats.' },
];
