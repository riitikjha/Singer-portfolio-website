export interface AudioTrack {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  format: string;
  duration: string;
  durationSeconds: number;
  mood: string;
  artwork: string;
  audioSrc: string;
  notes: string;
}

export interface LiveGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  aspectClass: string;
}

export interface VideoFeature {
  id: string;
  title: string;
  tag: string;
  description: string;
  thumbnailSrc: string;
  youtubeUrl: string;
  creditLine: string;
}

export interface JourneyMilestone {
  id: string;
  index: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
}

export const artistProfile = {
  stageName: "Gavaiya",
  legalName: "Siddhant Suryavanshi",
  monogram: "G",
  roleLine: "Vocalist · Performer · Gavaiya Live",
  heroHeadline: "GAVAIYA",
  heroSubheadline: "The Musical Identity of Siddhant Suryavanshi",
  heroStatement:
    "Creating moments that are not just heard, but felt.",
  heroIntro:
    "Winner of Hindustan Ke Hunarbaaz and three-time national-level winner — blending soulful melodies, timeless classics, and high-energy live musicianship.",
  heroPrimaryPhoto: "/images/gavaiya/IMG_6207.jpg",
  heroStageBackdrop: "/images/gavaiya/IMG_6209.jpg",
  bioPortraitMonochrome: "/images/gavaiya/IMG_6205.jpg",
  bioSecondaryMonochrome: "/images/gavaiya/IMG_6204.jpg",
  nightEditorialPhoto: "/images/gavaiya/IMG_6208.jpg",
  bioParagraphs: [
    "Gavaiya is the musical identity of Siddhant Suryavanshi, a singer and performer whose journey is driven by a deep passion for music and storytelling through melodies.",
    "A winner of Hindustan Ke Hunarbaaz and a three-time national-level winner, Gavaiya brings together soulful vocals, versatility, and a distinctive stage presence to create musical experiences that connect with audiences.",
    "Gavaiya Live takes this vision a step further, bringing together talented musicians to deliver an immersive live music experience. From soulful Bollywood melodies and timeless classics to contemporary hits and high-energy performances, Gavaiya is all about celebrating music in its truest form — creating moments that are not just heard, but felt.",
  ],
  quote:
    "Creating moments that are not just heard, but felt.",
  repertoirePillars: [
    "Soulful Bollywood Melodies",
    "Timeless Classics",
    "Contemporary Hits",
    "High-Energy Live Sets",
  ],
  phoneDisplay: "+91 97379 23741",
  phoneHref: "tel:+919737923741",
  whatsappNumber: "919737923741",
  whatsappUrl: "https://wa.me/919737923741",
  email: "gavaiyalive@gmail.com",
  instagramHandle: "gavaiya_",
  instagramUrl: "https://www.instagram.com/gavaiya_/",
  youtubeUrl: "https://youtu.be/BtgfNO-4Mww?si=JI-jG4bFVMukGMmt",
};

export const audioTracks: AudioTrack[] = [
  {
    id: "haye-rama-gavaiya",
    indexLabel: "01",
    title: "Haye Rama — Gavaiya Reel Mix",
    subtitle: "Gavaiya · Featured Opening Track",
    format: "WAV Master Mix (TDC V3.2)",
    duration: "01:08",
    durationSeconds: 68,
    mood: "Signature · Cinematic",
    artwork: "/images/gavaiya/IMG_6209.jpg",
    audioSrc: "/audio/haye-rama-gavaiya.wav",
    notes:
      "Opening website theme — Haye Rama (Gavaiya Reel Mix) by Gavaiya. Use the player controls anytime to pause, stop, or scrub.",
  },
  {
    id: "session-01",
    indexLabel: "02",
    title: "Vocal Session I — Studio Take",
    subtitle: "Gavaiya · Unplugged Vocal Showcase",
    format: "Original Audio Recording",
    duration: "01:04",
    durationSeconds: 64,
    mood: "Soulful · Intimate",
    artwork: "/images/gavaiya/IMG_6207.jpg",
    audioSrc: "/audio/gavaiya-session-01.mp4",
    notes:
      "Supplied artist vocal recording from Gavaiya's personal archive — listen directly in the interactive player.",
  },
  {
    id: "session-02",
    indexLabel: "03",
    title: "Vocal Session II — Live Arrangement",
    subtitle: "Gavaiya · Expressive Vocal Performance",
    format: "Original Audio Recording",
    duration: "01:27",
    durationSeconds: 87,
    mood: "Melodic · Dynamic",
    artwork: "/images/gavaiya/IMG_6208.jpg",
    audioSrc: "/audio/gavaiya-session-02.mp4",
    notes:
      "Supplied studio/vocal session track showcasing phrasing, dynamic control, and emotional depth.",
  },
];

export const featuredVideo: VideoFeature = {
  id: "kill-dil-live",
  title: "Kill Dil by Gavaiya",
  tag: "Official YouTube Live Performance",
  description:
    "Watch Gavaiya Live perform 'Kill Dil' — capturing the full-band live arrangement, stage presence, and vocal power in an intimate live setting.",
  thumbnailSrc: "/images/gavaiya/yt-feature.jpg",
  youtubeUrl: "https://youtu.be/BtgfNO-4Mww?si=JI-jG4bFVMukGMmt",
  creditLine: "Gavaiya Live · Click thumbnail or CTA to watch on YouTube",
};

export const liveGallery: LiveGalleryItem[] = [
  {
    id: "warehouse-band",
    title: "Gavaiya Live — Band Spotlight",
    category: "Live Concert",
    caption: "Atmospheric live ensemble set bathed in golden stage haze.",
    imageSrc: "/images/gavaiya/IMG_6209.jpg",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "tuxedo-encore",
    title: "Gala Monochrome — Encore",
    category: "Stage Appearance",
    caption: "High-contrast concert vocal delivery with full stage intensity.",
    imageSrc: "/images/gavaiya/IMG_6204.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "golden-silhouette",
    title: "Golden Hour Resonance",
    category: "Editorial Portrait",
    caption: "Vocal storytelling caught in warm tungsten backlight.",
    imageSrc: "/images/gavaiya/IMG_6207.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "live-evenings",
    title: "The Four Evenings — Live",
    category: "Concert Stage",
    caption: "High-energy audience connection during live show performance.",
    imageSrc: "/images/gavaiya/IMG_4228.jpg",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "nocturnal-mic",
    title: "After-Hours Showcase",
    category: "Night Set",
    caption: "Moody nocturnal performance framed in deep crimson and shadow.",
    imageSrc: "/images/gavaiya/IMG_6208.jpg",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "band-soundcheck",
    title: "Live Guitar & In-Ear Lock",
    category: "Gavaiya Live",
    caption: "On-stage musical chemistry with the Gavaiya Live band.",
    imageSrc: "/images/gavaiya/IMG_4229.jpg",
    aspectClass: "aspect-[16/10]",
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "identity",
    index: "01",
    badge: "Origin & Identity",
    title: "Siddhant Suryavanshi Becomes Gavaiya",
    subtitle: "Storytelling Through Melodies",
    description:
      "Driven by a deep passion for music and emotional storytelling, Siddhant Suryavanshi forged Gavaiya as a distinct artistic voice rooted in sincerity and connection.",
  },
  {
    id: "national-winner",
    index: "02",
    badge: "National Recognition",
    title: "Three-Time National-Level Winner",
    subtitle: "Verified Competitive Distinction",
    description:
      "Earned national-level top honors three times, establishing vocal versatility, classical sensitivity, and commanding stage poise.",
  },
  {
    id: "hunarbaaz",
    index: "03",
    badge: "Television Title",
    title: "Winner — Hindustan Ke Hunarbaaz",
    subtitle: "National Stage Victory",
    description:
      "Crowned winner of Hindustan Ke Hunarbaaz, bringing Gavaiya's soulful voice and magnetic performance style to audiences nationwide.",
  },
  {
    id: "gavaiya-live",
    index: "04",
    badge: "Live Collective",
    title: "Gavaiya Live",
    subtitle: "Full-Band Immersive Concerts",
    description:
      "Uniting talented musicians to craft unforgettable live shows across soulful Bollywood melodies, timeless classics, contemporary hits, and high-energy concert sets.",
  },
];

export const bookingEventTypes = [
  "Concert & Festival",
  "Wedding & Sangeet Gala",
  "Corporate Event",
  "Private Showcase",
  "Brand Collaboration",
] as const;
