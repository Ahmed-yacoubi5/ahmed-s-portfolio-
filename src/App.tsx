/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Mail,
  Phone,
  Youtube,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Play,
  Layers,
  Maximize2,
  Globe
} from 'lucide-react';

// Import assets
import ahmedImg from './assets/Ahmed-ai.png';
import creatureEnvImg from './assets/Creature Environment.png';
import creatureLandscapeImg from './assets/Creatures landscape.png';
import project2Img from './assets/game_menu_background.jpg';
import zouhairImg1 from './assets/Screenshot 2026-08-14 014709.png';
import zouhairImg2 from './assets/Screenshot 2026-08-14 014806.png';
import img22 from './assets/22.jpg';
import img23 from './assets/23.jpg';
import img24 from './assets/24.jpg';
import img25 from './assets/25.jpg';
import img26 from './assets/26.jpg';
import img27 from './assets/27.jpg';
import img28 from './assets/28.jpg';
import img29 from './assets/29.jpg';
import img30 from './assets/30.jpg';

// NGO project 2025 assets
const ngoLogo = '/assets/aistudio/guardians-of-the-mediterranean-high-resolution-logo_f53436d1.png';
const ngoPoster = '/assets/aistudio/Guardians_of_the_MEDITERRANEAN_66b0a8f2.png';
const ngoBanner = '/assets/aistudio/Beach_Getaway_Travel_Youtube_Thumbnail_for_Social_Media_India__31e54661.png';
const ngoCleanPost = '/assets/aistudio/Blue_And_Green_Retro_Minimalist_Beach_Gear_Facebook_Post_1d636398.png';
const ngoStory = '/assets/aistudio/Blue_Simple_Beach_Activity_Ideas_Instagram_Story_a9bbe22c.png';

// --- Types ---
type Page = 'home' | 'projects' | 'marketing' | 'contact';

interface Skill {
  name: string;
  category: string;
}

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

interface Project {
  id: number;
  name: string;
  description: string;
  images: string[];
  videoUrl?: string;
  prototypeUrl: string;
  prototypeLabel?: string;
  badge?: string;
}

// --- Data ---
const VALID_PAGES: Page[] = ['home', 'projects', 'marketing', 'contact'];

const getPageFromHash = (): Page => {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(raw as Page) ? (raw as Page) : 'home';
};

const getYouTubeId = (url: string): string | null => {
  const match = url.match(/(?:embed\/|youtu\.be\/|v=|\/v\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

const toAutoplayEmbedUrl = (url: string): string => {
  const id = getYouTubeId(url);
  if (id) {
    return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  }
  return url;
};

const SKILLS: Skill[] = [
  { name: 'Unity', category: 'Game Development' },
  { name: 'Unreal Engine', category: 'Game Development' },
  { name: 'Blender', category: '3D Modeling' },
  { name: 'Canva', category: 'Graphic Design' },
  { name: 'Git & GitHub', category: 'Version Control' },
  { name: 'Digital Marketing', category: 'Marketing' },
  { name: 'Video Editing', category: 'Marketing' }
];

const EXPERIENCE: Experience[] = [
  {
    title: 'Game Design Intern',
    company: 'Yajoura Games',
    period: 'July – August 2024',
    description: 'Solved marketing and positioning challenges for upcoming releases and developed a playable proof of concept for a Tunisian music card game.'
  },
  {
    title: 'IT Maintenance Intern',
    company: 'Compagnie des Phosphates de Gafsa (CPG)',
    period: 'August 2022',
    description: 'Supported day-to-day enterprise IT operations and gained hands-on experience in computer hardware diagnostics, maintenance, and troubleshooting.'
  }
];

const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'Creatures (PFE Game)',
    description: 'An action-adventure game featuring shapeshifting mechanics, developed in a two-person team as our final-year graduation project at ISAMM.',
    images: [creatureEnvImg, creatureLandscapeImg],
    videoUrl: 'https://www.youtube.com/embed/wmpYWJrmVjA',
    prototypeUrl: 'https://drive.google.com/drive/folders/1pw01koZsmOj3uVqeJSzzELcRaKNZwGKG?usp=drive_link'
  },
  {
    id: 2,
    name: 'Bubble Brawl (GGJ 2025)',
    description: 'A fast-paced local two-player brawler created for Global Game Jam 2025, built around energetic duo matches and quick pick-up-and-play mechanics.',
    images: [project2Img],
    videoUrl: 'https://www.youtube.com/embed/wzsO8o1S94g',
    prototypeUrl: 'https://ggjv4.s3.us-west-1.amazonaws.com/files/games/2025/828780/exec/Ramdal%20Games%20GGJ%20Build_0.7z?VersionId=A9CcOacIZeUjM09ypSZolDK_EX74ub6l'
  },
  {
    id: 3,
    name: 'Dougga: Echoes of an Ancient City',
    description: 'A work-in-progress VR web experience recreating the archaeological site of Dougga in its historical form.',
    images: ['/assets/aistudio/5a77ac28-c1e5-4f08-8066-7d7d86e4a8da_96dcce51.png'],
    prototypeUrl: 'https://thugga-echoes-of-an-ancient-city-work-in-progress.ai.studio',
    prototypeLabel: 'Play Live App',
    badge: 'Live Web / VR · WIP'
  }
];

interface SingleImageMedia {
  type: 'image';
  url: string;
  title?: string;
  fit?: 'cover' | 'contain';
}

interface VideoMedia {
  type: 'video';
  url: string;
  title?: string;
}

interface GalleryMedia {
  type: 'gallery' | 'images' | 'image_series';
  images: (string | { url: string; title?: string })[];
  title?: string;
}

type MarketingMedia = SingleImageMedia | VideoMedia | GalleryMedia;

interface MarketingItem {
  id: number;
  title: string;
  description: string;
  category: string;
  media: MarketingMedia[];
}

const MARKETING_MATERIALS: MarketingItem[] = [
  {
    id: 1,
    title: 'Yajoura Internship Campaign Assets',
    description: 'Teaser and gameplay trailer edits created to build community anticipation ahead of Yajoura Games’ upcoming music game.',
    category: 'Game Marketing',
    media: [
      {
        type: 'video',
        url: 'https://www.youtube.com/embed/fnWIaKyn7Iw?si=wpCZpxPtjRzb2x4t',
        title: 'Teaser Trailer'
      },
      {
        type: 'video',
        url: 'https://www.youtube.com/embed/St6DAfpMP2c?si=ur8TNo3NP4FkZeGB',
        title: 'Gameplay Trailer'
      }
    ]
  },
  {
    id: 2,
    title: 'Bubble Brawl Visual Launch Kit',
    description: 'Key art banner and edited gameplay montage delivered under Global Game Jam deadlines to showcase core duo combat mechanics.',
    category: 'Graphic Design',
    media: [
      {
        type: 'image',
        url: project2Img,
        title: 'Key Art & Banner Layout'
      },
      {
        type: 'video',
        url: 'https://www.youtube.com/embed/wzsO8o1S94g',
        title: 'Action Montage Clip'
      }
    ]
  },
  {
    id: 3,
    title: 'Zouhair Gouja Revival Project',
    description: 'A Master’s degree rebranding concept designed to reposition Zouhair Gouja from a niche offering to a broader mainstream audience.',
    category: 'Graphic Design',
    media: [
      {
        type: 'gallery',
        title: 'Logo & Brand Guidelines',
        images: [
          { url: img22, title: 'Brand Sheet 1' },
          { url: img23, title: 'Brand Sheet 2' },
          { url: img24, title: 'Brand Sheet 3' },
          { url: img25, title: 'Brand Sheet 4' },
          { url: img26, title: 'Brand Sheet 5' },
          { url: img27, title: 'Brand Sheet 6' },
          { url: img28, title: 'Brand Sheet 7' },
          { url: img29, title: 'Brand Sheet 8' },
          { url: img30, title: 'Brand Sheet 9' }
        ]
      },
      {
        type: 'image',
        url: zouhairImg1,
        title: 'Poster Concept 1'
      },
      {
        type: 'image',
        url: zouhairImg2,
        title: 'Poster Concept 2'
      }
    ]
  },
  {
    id: 4,
    title: 'Guardians of the Mediterranean (NGO Concept)',
    description: 'A self-initiated 2025 campaign imagining the brand identity and social media rollout for a fictional marine conservation NGO fighting coastal pollution.',
    category: 'Campaign Design',
    media: [
      {
        type: 'image',
        url: ngoPoster,
        title: 'Marine Preservation Poster'
      },
      {
        type: 'image',
        url: ngoBanner,
        title: 'Coastal Awareness Banner (Nabeul)'
      },
      {
        type: 'image',
        url: ngoCleanPost,
        title: 'Beach Cleanup Call to Action'
      },
      {
        type: 'image',
        url: ngoStory,
        title: 'Awareness Story Infographic'
      },
      {
        type: 'image',
        url: ngoLogo,
        title: 'Brand Identity Logo',
        fit: 'contain'
      }
    ]
  },
  {
    id: 5,
    title: 'ODEC 2024 Highlight Video',
    description: 'A personal video editing project capturing my ODEC 2024 experience through upbeat pacing, humor, and storytelling.',
    category: 'Video Production',
    media: [
      {
        type: 'video',
        url: 'https://www.youtube.com/embed/keIRqj40-vE?si=Ym7HHSl5xRxiPOvv',
        title: 'ODEC 2024 Recap Edit'
      }
    ]
  }
];

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Game Projects', value: 'projects' },
    { label: 'Marketing Material', value: 'marketing' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-bg-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setPage('home')}
        >
          <span className="text-2xl font-display font-bold gradient-text">AE.</span>
          <span className="hidden sm:inline text-sm font-medium text-gray-300 tracking-wide">
            Ahmed Elyaakoubi
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm font-medium transition-colors hover:text-accent-blue cursor-pointer ${
                currentPage === link.value ? 'text-accent-blue' : 'text-gray-400'
              }`}
            >
              {link.label}
              {currentPage === link.value && (
                <motion.div
                  layoutId="nav-underline"
                  className="h-0.5 bg-accent-blue mt-1 rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="md:hidden text-gray-100 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-dark border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.value}
                  onClick={() => {
                    setPage(link.value);
                    setIsOpen(false);
                  }}
                  className={`text-left text-lg font-medium cursor-pointer ${
                    currentPage === link.value ? 'text-accent-blue' : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Typewriter = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(texts[0].length);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (subIndex === texts[index].length && !reverse) {
      timeout = setTimeout(() => setReverse(true), 2200);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 55 : 110);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="typewriter text-accent-blue font-mono">
      {texts[index].substring(0, subIndex)}
    </span>
  );
};

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section — rendered visibly on SSR (no opacity:0 flash) */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <div className="relative mb-10">
          <div className="gradient-border w-48 h-48 md:w-64 md:h-64 p-1">
            <div className="w-full h-full rounded-full overflow-hidden bg-bg-dark flex items-center justify-center relative shadow-2xl">
              <img
                src={ahmedImg}
                alt="Ahmed Elyaakoubi"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute -inset-4 bg-accent-blue/20 blur-3xl rounded-full -z-10 animate-pulse" />
        </div>

        <h1 className="text-5xl md:text-8xl font-display font-black mb-4">
          Ahmed <span className="gradient-text">Elyaakoubi</span>
        </h1>

        <div className="text-xl md:text-3xl text-gray-300 mb-6 h-10">
          <Typewriter texts={['Game Developer', 'Digital Marketer', '3D & Visual Designer']} />
        </div>

        <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          Building interactive games, 3D experiences, and visual campaigns—from concept to playable build.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setPage('projects')}
            className="px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full font-bold text-lg flex items-center gap-2 shadow-lg shadow-accent-blue/20 cursor-pointer"
          >
            View Game Projects <ChevronRight size={20} />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setPage('contact')}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 rounded-full font-semibold text-lg transition-colors cursor-pointer"
          >
            Get in Touch
          </motion.button>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl mb-4">Core <span className="gradient-text">Skills</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tools and disciplines I rely on across game development, 3D art, and campaign production.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={false}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.04 }}
              className="glass-card p-6 hover:bg-white/10 transition-colors group flex flex-col justify-between w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                  {skill.category}
                </span>
              </div>
              <h3 className="text-xl font-medium tracking-tight text-white group-hover:text-accent-blue transition-colors">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl mb-4">Work <span className="gradient-text">Experience</span></h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />

          {EXPERIENCE.map((exp, i) => (
            <div
              key={`${exp.company}-${exp.title}`}
              className={`relative mb-12 pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right md:ml-0' : 'md:pl-12 md:ml-auto'}`}
            >
              {/* Dot */}
              <div className={`absolute top-2 w-4 h-4 bg-accent-blue rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10
                left-[7px] md:left-auto
                ${i % 2 === 0 ? 'md:right-[-9px]' : 'md:left-[-9px]'}`}
              />

              <div className="glass-card p-6 hover:bg-white/10 transition-colors">
                <span className="text-accent-blue font-mono text-sm mb-2 block">{exp.period}</span>
                <h3 className="text-2xl mb-1">{exp.title}</h3>
                <h4 className="text-gray-300 font-medium mb-4">{exp.company}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

interface LightboxState {
  type: 'image' | 'video' | 'gallery';
  url?: string;
  title?: string;
  images?: (string | { url: string; title?: string })[];
  activeIndex?: number;
}

const LazyYouTubeEmbed = ({
  url,
  title,
  onExpand
}: {
  url: string;
  title?: string;
  onExpand?: () => void;
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const videoId = getYouTubeId(url);
  const thumbUrl = videoId && !thumbFailed
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : null;

  if (isLoaded) {
    return (
      <div className="relative rounded-xl overflow-hidden aspect-video bg-black border border-white/10 group/video">
        <iframe
          width="100%"
          height="100%"
          src={toAutoplayEmbedUrl(url)}
          title={title || 'Video Player'}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label="Expand video"
            className="absolute top-2 right-2 opacity-0 group-hover/video:opacity-100 transition-opacity bg-black/70 hover:bg-accent-blue text-white p-1.5 rounded-lg z-20 backdrop-blur-sm border border-white/10 cursor-pointer"
          >
            <Maximize2 size={14} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setIsLoaded(true)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsLoaded(true);
        }
      }}
      aria-label={`Play video: ${title || 'YouTube Video'}`}
      className="relative rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-bg-navy via-bg-dark to-black border border-white/10 hover:border-accent-blue/50 transition-colors group/media cursor-pointer"
    >
      {thumbUrl ? (
        <img
          src={thumbUrl}
          alt={title || 'Video thumbnail'}
          loading="lazy"
          onError={() => setThumbFailed(true)}
          className="w-full h-full object-cover opacity-80 group-hover/media:opacity-100 transition-all duration-500 group-hover/media:scale-105"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent-blue/15 to-accent-purple/15" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/20 to-transparent flex items-end p-3.5">
        <div className="flex items-center justify-between w-full gap-2">
          <span className="text-xs font-medium text-white truncate">
            {title || 'Watch Video'}
          </span>
          <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-accent-blue/25 text-accent-blue border border-accent-blue/30">
            Video
          </span>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-12 h-12 rounded-full bg-accent-blue/85 text-white flex items-center justify-center shadow-[0_0_24px_rgba(59,130,246,0.45)] group-hover/media:scale-110 transition-transform duration-300">
          <Play fill="currentColor" size={18} className="ml-0.5" />
        </div>
      </div>

      {onExpand && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExpand();
          }}
          aria-label="Expand video in lightbox"
          className="absolute top-2 right-2 opacity-0 group-hover/media:opacity-100 transition-opacity bg-black/70 hover:bg-accent-blue text-white p-1.5 rounded-lg z-20 backdrop-blur-sm border border-white/10 cursor-pointer"
        >
          <Maximize2 size={14} />
        </button>
      )}
    </div>
  );
};

const MediaLightbox = ({
  lightbox,
  setLightbox
}: {
  lightbox: LightboxState | null;
  setLightbox: (state: LightboxState | null) => void;
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (lightbox.type === 'gallery' && lightbox.images && lightbox.images.length > 1) {
        const total = lightbox.images.length;
        const current = lightbox.activeIndex || 0;
        if (e.key === 'ArrowLeft') {
          setLightbox({ ...lightbox, activeIndex: (current - 1 + total) % total });
        } else if (e.key === 'ArrowRight') {
          setLightbox({ ...lightbox, activeIndex: (current + 1) % total });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, setLightbox]);

  return (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer z-[110]"
          >
            <X size={24} />
          </button>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card overflow-hidden bg-bg-dark/80 border border-white/15 p-2 md:p-4 relative">
              {lightbox.type === 'video' && lightbox.url && (
                <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
                  <iframe
                    width="100%"
                    height="100%"
                    src={toAutoplayEmbedUrl(lightbox.url)}
                    title={lightbox.title || 'Video Player'}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              )}

              {lightbox.type === 'image' && lightbox.url && (
                <div className="relative rounded-lg overflow-hidden flex justify-center bg-black/40 min-h-[45vh]">
                  <img
                    src={lightbox.url}
                    alt={lightbox.title || 'Expanded asset'}
                    className="max-h-[75vh] object-contain rounded-lg shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {lightbox.type === 'gallery' && lightbox.images && (
                <div className="relative rounded-lg overflow-hidden flex flex-col items-center justify-center bg-black/40 min-h-[45vh]">
                  {(() => {
                    const total = lightbox.images.length;
                    const active = (lightbox.activeIndex || 0) % total;
                    const activeItem = lightbox.images[active];
                    const activeUrl = typeof activeItem === 'string' ? activeItem : activeItem.url;
                    const itemTitle = typeof activeItem === 'string' ? lightbox.title : (activeItem.title || lightbox.title);

                    return (
                      <>
                        <div className="relative w-full flex justify-center items-center">
                          <img
                            src={activeUrl}
                            alt={itemTitle || 'Gallery image'}
                            className="max-h-[72vh] object-contain rounded-lg shadow-2xl"
                            referrerPolicy="no-referrer"
                          />

                          {total > 1 && (
                            <>
                              <button
                                type="button"
                                aria-label="Previous image"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setLightbox({
                                    ...lightbox,
                                    activeIndex: (active - 1 + total) % total
                                  });
                                }}
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-accent-purple text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer z-30"
                              >
                                <ChevronLeft size={24} />
                              </button>
                              <button
                                type="button"
                                aria-label="Next image"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setLightbox({
                                    ...lightbox,
                                    activeIndex: (active + 1) % total
                                  });
                                }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-accent-purple text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer z-30"
                              >
                                <ChevronRight size={24} />
                              </button>
                            </>
                          )}
                        </div>

                        <div className="w-full pt-4 pb-2 px-4 flex flex-wrap justify-between items-center gap-3 text-sm font-sans text-gray-300 border-t border-white/10 mt-3">
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-white">{itemTitle}</span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-accent-purple/20 text-accent-purple border border-accent-purple/30">
                              {active + 1} / {total}
                            </span>
                          </div>

                          {total > 1 && (
                            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
                              {lightbox.images.map((imgObj, dotIdx) => {
                                const dotUrl = typeof imgObj === 'string' ? imgObj : imgObj.url;
                                return (
                                  <button
                                    type="button"
                                    key={dotIdx}
                                    aria-label={`View image ${dotIdx + 1}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setLightbox({ ...lightbox, activeIndex: dotIdx });
                                    }}
                                    className={`w-9 h-9 rounded-md overflow-hidden border transition-all cursor-pointer ${
                                      dotIdx === active
                                        ? 'border-accent-purple scale-110 shadow-lg shadow-accent-purple/30'
                                        : 'border-white/20 opacity-50 hover:opacity-100'
                                    }`}
                                  >
                                    <img
                                      src={dotUrl}
                                      alt={`Thumbnail ${dotIdx + 1}`}
                                      className="w-full h-full object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {lightbox.type !== 'gallery' && lightbox.title && (
                <div className="p-4 flex justify-between items-center text-sm font-sans text-gray-300 border-t border-white/10 mt-2">
                  <span className="font-medium text-white">{lightbox.title}</span>
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    {lightbox.type === 'video' ? 'Video Playback' : 'Full Resolution'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ProjectSlideshow = ({
  images,
  name,
  onImageClick
}: {
  images: string[];
  name: string;
  onImageClick?: (index: number) => void;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const safeIndex = images.length > 0 ? currentIndex % images.length : 0;

  const nextSlide = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (images.length === 0) return null;

  return (
    <div
      onClick={() => onImageClick?.(safeIndex)}
      className="relative aspect-video overflow-hidden group/slideshow bg-black/40 cursor-zoom-in"
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={safeIndex}
          src={images[safeIndex]}
          alt={`${name} screenshot ${safeIndex + 1}`}
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover/slideshow:scale-105"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>

      <div className="absolute top-3 right-3 opacity-0 group-hover/slideshow:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm p-1.5 rounded-lg text-white/90 border border-white/10 pointer-events-none z-20">
        <Maximize2 size={14} />
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover/slideshow:opacity-100 transition-opacity hover:bg-accent-blue z-20 cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover/slideshow:opacity-100 transition-opacity hover:bg-accent-blue z-20 cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === safeIndex ? 'w-4 bg-accent-blue' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectsPage = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-32">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl mb-4">Game <span className="gradient-text">Projects</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Selected playable prototypes, jam builds, and interactive experiences developed solo and in collaborative teams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, i) => {
          const isOrphanOnTablet = PROJECTS.length % 2 === 1 && i === PROJECTS.length - 1;
          return (
            <motion.div
              key={project.id}
              initial={false}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className={`glass-card overflow-hidden group flex flex-col ${
                isOrphanOnTablet ? 'md:col-span-2 md:max-w-[calc(50%-1rem)] md:w-full md:mx-auto lg:col-span-1 lg:max-w-none' : ''
              }`}
            >
              {project.images.length > 0 ? (
                <ProjectSlideshow
                  images={project.images}
                  name={project.name}
                  onImageClick={(index) =>
                    setLightbox(
                      project.images.length > 1
                        ? {
                            type: 'gallery',
                            title: project.name,
                            images: project.images.map((url, idx) => ({
                              url,
                              title: `${project.name} — Screenshot ${idx + 1}`
                            })),
                            activeIndex: index
                          }
                        : {
                            type: 'image',
                            url: project.images[0],
                            title: project.name
                          }
                    )
                  }
                />
              ) : (
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-accent-blue/20 via-bg-dark to-accent-purple/20 border-b border-white/5 flex flex-col items-center justify-center p-6 text-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.18),transparent_65%)]" />
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent-blue mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Globe size={28} />
                  </div>
                  {project.badge && (
                    <span className="relative z-10 text-xs font-mono uppercase tracking-widest text-accent-blue/90">
                      {project.badge}
                    </span>
                  )}
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-2xl">{project.name}</h3>
                </div>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-4 mt-auto">
                  {project.videoUrl ? (
                    <LazyYouTubeEmbed
                      url={project.videoUrl}
                      title={`${project.name} — Gameplay`}
                      onExpand={() =>
                        setLightbox({
                          type: 'video',
                          url: project.videoUrl,
                          title: `${project.name} — Gameplay`
                        })
                      }
                    />
                  ) : (
                    <a
                      href={project.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aspect-video rounded-xl overflow-hidden bg-black/30 border border-white/10 hover:border-accent-blue/50 flex flex-col items-center justify-center p-6 text-center transition-colors group/live"
                    >
                      <div className="w-12 h-12 rounded-full bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center text-accent-blue mb-3 group-hover/live:bg-accent-blue group-hover/live:text-white transition-colors">
                        <Play fill="currentColor" size={18} className="ml-0.5" />
                      </div>
                      <span className="text-sm font-semibold text-white mb-1">
                        Interactive Hosted Experience
                      </span>
                      <span className="text-xs text-gray-400">
                        Opens full-screen in a new tab
                      </span>
                    </a>
                  )}

                  <a
                    href={project.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      project.prototypeLabel
                        ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-lg shadow-accent-blue/20 hover:opacity-90'
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {project.prototypeLabel || 'View Prototype'} <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <MediaLightbox lightbox={lightbox} setLightbox={setLightbox} />
    </div>
  );
};

interface ModularMediaContainerProps {
  key?: number | string;
  media: MarketingMedia;
  onOpenLightbox: (state: LightboxState) => void;
  className?: string;
}

const ModularMediaContainer = ({
  media,
  onOpenLightbox,
  className = ''
}: ModularMediaContainerProps) => {
  const [slideIndex, setSlideIndex] = useState(0);

  if (media.type === 'video') {
    return (
      <div className={className}>
        <LazyYouTubeEmbed
          url={media.url}
          title={media.title}
          onExpand={() => onOpenLightbox({ type: 'video', url: media.url, title: media.title })}
        />
      </div>
    );
  }

  if (media.type === 'gallery' || media.type === 'images' || media.type === 'image_series') {
    const total = media.images.length;
    const safeIndex = total > 0 ? slideIndex % total : 0;
    const currentItem = media.images[safeIndex];
    const currentUrl = typeof currentItem === 'string' ? currentItem : currentItem?.url || '';
    const currentTitle = typeof currentItem === 'string' ? media.title : currentItem?.title || media.title;

    return (
      <div className={`relative rounded-xl overflow-hidden aspect-video bg-black/40 border border-white/10 group/media ${className}`}>
        <div
          onClick={() => onOpenLightbox({
            type: 'gallery',
            images: media.images,
            activeIndex: safeIndex,
            title: media.title
          })}
          className="w-full h-full cursor-zoom-in relative"
        >
          <img
            src={currentUrl}
            alt={currentTitle || 'Gallery asset'}
            loading="lazy"
            className="w-full h-full object-cover opacity-85 group-hover/media:opacity-100 transition-all duration-500 group-hover/media:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent flex items-end p-4">
            <div className="flex items-center justify-between w-full gap-2">
              <span className="text-xs font-medium text-white font-sans truncate">
                {currentTitle || media.title || 'Image Gallery'}
              </span>
              <div className="shrink-0 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-accent-purple/30 text-accent-purple border border-accent-purple/30">
                <Layers size={11} />
                <span>{safeIndex + 1}/{total}</span>
              </div>
            </div>
          </div>
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setSlideIndex((prev) => (prev - 1 + total) % total);
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-accent-purple text-white flex items-center justify-center opacity-0 group-hover/media:opacity-100 transition-all border border-white/10 cursor-pointer z-20"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setSlideIndex((prev) => (prev + 1) % total);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-accent-purple text-white flex items-center justify-center opacity-0 group-hover/media:opacity-100 transition-all border border-white/10 cursor-pointer z-20"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>
    );
  }

  const singleImg = media as SingleImageMedia;
  const isContain = singleImg.fit === 'contain';
  return (
    <div
      onClick={() => onOpenLightbox({ type: 'image', url: singleImg.url, title: singleImg.title })}
      className={`relative rounded-xl overflow-hidden aspect-video border border-white/5 group/media cursor-zoom-in ${
        isContain ? 'bg-bg-dark/80 p-3' : 'bg-black/40'
      } ${className}`}
    >
      <img
        src={singleImg.url}
        alt={singleImg.title || 'Marketing asset'}
        loading="lazy"
        className={`w-full h-full transition-all duration-500 group-hover/media:scale-105 ${
          isContain ? 'object-contain opacity-95 group-hover/media:opacity-100' : 'object-cover opacity-85 group-hover/media:opacity-100'
        }`}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent flex items-end p-4 pointer-events-none">
        <div className="flex items-center justify-between w-full gap-2">
          <span className="text-xs font-medium text-white font-sans truncate">
            {singleImg.title || 'View Image'}
          </span>
          <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-white/10 text-gray-300 border border-white/10">
            Image
          </span>
        </div>
      </div>
      <div className="absolute top-3 right-3 opacity-0 group-hover/media:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm p-1.5 rounded-lg text-white/80 pointer-events-none">
        <Maximize2 size={14} />
      </div>
    </div>
  );
};

const MarketingPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const categories = ['All', ...Array.from(new Set(MARKETING_MATERIALS.map(item => item.category)))];

  const filteredMaterials = activeFilter === 'All'
    ? MARKETING_MATERIALS
    : MARKETING_MATERIALS.filter(item => item.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-32 relative">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl mb-4">Marketing <span className="gradient-text">Material</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          Campaign kits, launch trailers, brand identities, and edited video reels designed to capture attention and engage audiences.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              activeFilter === cat
                ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-lg shadow-accent-blue/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Balanced Modular Grid Showcase */}
      <div
        className={`grid gap-8 ${
          filteredMaterials.length === 1
            ? 'grid-cols-1 max-w-3xl mx-auto'
            : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {filteredMaterials.map((item, idx) => {
          const isOrphanCard =
            filteredMaterials.length > 1 &&
            filteredMaterials.length % 2 === 1 &&
            idx === filteredMaterials.length - 1;

          return (
            <div
              key={item.id}
              className={`glass-card p-8 flex flex-col justify-between ${
                isOrphanCard ? 'md:col-span-2 md:max-w-[calc(50%-1rem)] md:w-full md:mx-auto' : ''
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-6 gap-3">
                  <span className="px-4 py-1 rounded-full text-xs font-mono font-medium tracking-widest uppercase bg-accent-blue/15 text-accent-blue border border-accent-blue/15">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    {item.media.length} {item.media.length === 1 ? 'Asset' : 'Assets'}
                  </span>
                </div>

                <h3 className="text-3xl font-display font-medium tracking-tight mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">{item.description}</p>

                <div>
                  <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Media Assets</h4>
                  <div className={`grid gap-4 ${item.media.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {item.media.map((mediaItem, mIdx) => {
                      const isOddLastMedia =
                        item.media.length > 1 &&
                        item.media.length % 2 === 1 &&
                        mIdx === item.media.length - 1;

                      return (
                        <ModularMediaContainer
                          key={mIdx}
                          media={mediaItem}
                          onOpenLightbox={(state) => setLightbox(state)}
                          className={
                            isOddLastMedia
                              ? 'sm:col-span-2 sm:max-w-[calc(50%-0.5rem)] sm:w-full sm:mx-auto'
                              : ''
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <MediaLightbox lightbox={lightbox} setLightbox={setLightbox} />
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/10 blur-[120px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            x: [0, -100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full"
        />
      </div>

      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl mb-4">Get in <span className="gradient-text">Touch</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Open to game development, creative marketing, and multimedia opportunities. Feel free to reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
        {[
          { icon: <Phone />, label: 'Phone', value: '+216 27 861 705', href: 'tel:+21627861705' },
          { icon: <Mail />, label: 'Email', value: 'ahmedchihi00@gmail.com', href: 'mailto:ahmedchihi00@gmail.com' },
          { icon: <Youtube />, label: 'YouTube', value: 'Video Editing Showcase', href: 'https://www.youtube.com/@ahmed8743ify' },
          { icon: <Github />, label: 'GitHub', value: 'Code & Repositories', href: 'https://github.com/Ahmed-yacoubi5' }
        ].map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-card p-8 flex flex-col items-center text-center group hover:bg-white/10 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent-blue/10 flex items-center justify-center text-accent-blue mb-6 group-hover:bg-accent-blue group-hover:text-white transition-colors">
              {item.icon}
            </div>
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">{item.label}</span>
            <span className="text-lg font-bold break-all sm:break-normal">{item.value}</span>
          </motion.a>
        ))}
      </div>

      <footer className="mt-24 text-gray-500 text-sm font-mono">
        © 2026 Ahmed Elyaakoubi. All rights reserved.
      </footer>
    </div>
  );
};

// --- Background Pattern ---

const GameBackgroundPattern = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none" aria-hidden="true">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-3xl" />
      
      {/* Alternating Game Controller Pattern in subtle Blue and White */}
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="gamepad-pattern"
            width="130"
            height="130"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-15)"
          >
            {/* Subtle Blue Gamepad Icon */}
            <g transform="translate(16, 16) scale(1.3)" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.12">
              <path d="M6 12h4m-2-2v4m10-2h.01m2-2h.01M6 6h12a6 6 0 0 1 6 6v3a3 3 0 0 1-3 3h-.5a2.5 2.5 0 0 0-2.12 1.18l-.58.88A2.5 2.5 0 0 1 14.7 21h-5.4a2.5 2.5 0 0 1-2.1-1.04l-.58-.88A2.5 2.5 0 0 0 4.5 18H4a3 3 0 0 1-3-3v-3a6 6 0 0 1 6-6Z" />
            </g>

            {/* Subtle White Gamepad Icon (Alternating offset position) */}
            <g transform="translate(81, 81) scale(1.3)" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.06">
              <path d="M6 12h4m-2-2v4m10-2h.01m2-2h.01M6 6h12a6 6 0 0 1 6 6v3a3 3 0 0 1-3 3h-.5a2.5 2.5 0 0 0-2.12 1.18l-.58.88A2.5 2.5 0 0 1 14.7 21h-5.4a2.5 2.5 0 0 1-2.1-1.04l-.58-.88A2.5 2.5 0 0 0 4.5 18H4a3 3 0 0 1-3-3v-3a6 6 0 0 1 6-6Z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gamepad-pattern)" />
      </svg>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPageState] = useState<Page>('home');
  const hasNavigatedRef = useRef(false);

  // Sync with URL hash on client mount and browser Back/Forward
  useEffect(() => {
    const syncFromHash = () => {
      const target = getPageFromHash();
      setPageState((current) => {
        if (current !== target) {
          hasNavigatedRef.current = true;
        }
        return target;
      });
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const setPage = (nextPage: Page) => {
    hasNavigatedRef.current = true;
    setPageState(nextPage);
    if (typeof window !== 'undefined') {
      const nextHash = `#${nextPage}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    }
  };

  // Scroll to top on page change
  useEffect(() => {
    if (typeof window !== 'undefined' && hasNavigatedRef.current) {
      window.scrollTo(0, 0);
    }
  }, [page]);

  return (
    <div className="min-h-screen relative">
      <GameBackgroundPattern />
      <Navbar currentPage={page} setPage={setPage} />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={hasNavigatedRef.current ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {page === 'home' && <HomePage setPage={setPage} />}
            {page === 'projects' && <ProjectsPage />}
            {page === 'marketing' && <MarketingPage />}
            {page === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
