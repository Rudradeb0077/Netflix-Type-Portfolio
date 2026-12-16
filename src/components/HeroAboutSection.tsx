import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react';
import { Film, Palette, Play, Sparkles } from 'lucide-react';
import { Button, Card, Chip, Chips, MenuItem, SplitButton } from 'material/react';
import { PORTFOLIO_ITEMS, PROFILE, type PortfolioItem } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

interface HeroAboutSectionProps {
  revealReady?: boolean;
  onNavigate: (sectionId: string) => void;
  onSelectPortfolioFilter: (filter: 'All' | 'Images' | 'Videos') => void;
  onOpenPortfolioItem: (item: PortfolioItem) => void;
}

type StudioStyle = CSSProperties & {
  '--hero-delay'?: string;
  '--blur-delay'?: string;
  '--card-rest-transform'?: string;
  '--card-hover-transform'?: string;
};

const FEATURED_REEL =
  PORTFOLIO_ITEMS.find((item) => item.id === 'pf-04') ??
  PORTFOLIO_ITEMS.find((item) => item.category === 'Videos') ??
  PORTFOLIO_ITEMS[0];

const ORBIT_IMAGE_LEFT =
  PORTFOLIO_ITEMS.find((item) => item.id === 'pf-07') ?? PORTFOLIO_ITEMS[0];

const ORBIT_VIDEO_RIGHT =
  PORTFOLIO_ITEMS.find((item) => item.id === 'pf-13') ?? FEATURED_REEL;

const COLOR_GRADE_ITEM =
  PORTFOLIO_ITEMS.find((item) => item.id === 'pf-16') ?? FEATURED_REEL;

const PROOF_THUMBS = [
  {
    src: '/assets/portfolio/7.jpg',
    alt: 'Kedia Organic A2 Vedic Ghee creative',
  },
  {
    src: '/assets/portfolio/2.png',
    alt: 'David Beckham editorial poster',
  },
  {
    src: '/assets/portfolio/18.jpeg',
    alt: 'Muscle Nectar Whey Protein creative',
  },
  {
    src: '/assets/portfolio/batman.png',
    alt: 'The Batman concept poster',
  },
];

function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  target.style.setProperty('--glow-x', `${x}px`);
  target.style.setProperty('--glow-y', `${y}px`);
}

function heroDelay(ms: number): StudioStyle {
  return { '--hero-delay': `${ms}ms` };
}

function blurDelay(ms: number): StudioStyle {
  return { '--blur-delay': `${ms}ms` };
}

export function HeroAboutSection({
  revealReady = true,
  onNavigate,
  onSelectPortfolioFilter,
  onOpenPortfolioItem,
}: HeroAboutSectionProps) {
  const [isMdUp, setIsMdUp] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const blurWordClass = revealReady
    ? 'studio-blur-word studio-blur-word--active'
    : 'studio-blur-word';
  const handleSplitSelect = (event: CustomEvent<{ value: string | null }>) => {
    const val = event.detail?.value;
    if (val === 'resume') {
      onNavigate('resume');
    } else if (val === 'contact') {
      onNavigate('contact');
    }
  };

  const handleChipClick = (value: string) => {
    if (value === 'location') {
      onNavigate('contact');
    } else if (value === 'graphic-designer') {
      onSelectPortfolioFilter('Images');
      onNavigate('portfolio');
    } else if (value === 'video-editor') {
      onSelectPortfolioFilter('Videos');
      onNavigate('portfolio');
    }
  };

  return (
    <section
      id="about"
      aria-label="Hero and About Rudradeb Sinha Roy"
      className="scroll-mt-24 pt-6 sm:pt-10 lg:pt-12"
    >
      {/* ====================================================================
          1. SPATIAL EDITORIAL HERO STAGE
         ==================================================================== */}
      <div className="relative overflow-visible pb-4 pt-2 sm:pb-6">
        {/* Top-Right Rotating Editorial Stamp Emblem */}
        <div
          style={heroDelay(220)}
          className="studio-hero-enter-soft pointer-events-none absolute right-2 top-0 hidden h-[96px] w-[96px] items-center justify-center md:flex lg:right-6 lg:top-2"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 120 120"
            className="studio-stamp-spin h-full w-full text-[var(--mtrl-sys-color-on-surface-variant)]"
          >
            <defs>
              <path
                id="heroStampCircle"
                d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="9.2"
              fontWeight="500"
              letterSpacing="2.4"
              className="studio-mono"
            >
              <textPath href="#heroStampCircle" startOffset="0%">
                GRAPHIC DESIGN · VIDEO EDITING ·
              </textPath>
            </text>
          </svg>
          {/* Center 4-point editorial star & fine hairline ticks */}
          <svg
            viewBox="0 0 36 36"
            className="absolute h-8 w-8 text-[var(--mtrl-sys-color-on-surface)]"
            fill="currentColor"
          >
            <path d="M18 6.5 L20.2 15.8 L29.5 18 L20.2 20.2 L18 29.5 L15.8 20.2 L6.5 18 L15.8 15.8 Z" />
          </svg>
        </div>

        {/* Centered Editorial Typographic Header */}
        <div className="relative z-20 mx-auto max-w-6xl text-center">
          <h1 className="studio-display mt-8 text-[clamp(2.85rem,7.5vw,6.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-[var(--mtrl-sys-color-on-surface)] sm:mt-12 lg:mt-16">
            <span style={blurDelay(0)} className={blurWordClass}>
              Visual
            </span>{' '}
            <span style={blurDelay(110)} className={blurWordClass}>
              stories
            </span>
            <span className="mt-1.5 block italic font-bold text-[var(--mtrl-sys-color-on-surface)]">
              <span style={blurDelay(220)} className={blurWordClass}>
                in
              </span>{' '}
              <span
                style={blurDelay(320)}
                className={`${blurWordClass} text-[var(--mtrl-sys-color-primary)]`}
              >
                design
              </span>{' '}
              <span style={blurDelay(420)} className={blurWordClass}>
                &amp;
              </span>{' '}
              <span
                style={blurDelay(520)}
                className={`${blurWordClass} text-[var(--mtrl-sys-color-tertiary)]`}
              >
                motion.
              </span>
            </span>
          </h1>

          <p
            style={heroDelay(100)}
            className="studio-hero-enter-soft mx-auto mt-6 max-w-[580px] text-center text-[15.5px] leading-[1.65] text-[var(--mtrl-sys-color-on-surface-variant)] text-balance sm:text-[17px]"
          >
            <strong className="font-semibold text-[var(--mtrl-sys-color-on-surface)]">
              {PROFILE.name}
            </strong>{' '}
            helps brands stand out with bold identities, editorial posters, and high-retention
            motion edits — crafted in Kolkata, India.
          </p>

          {/* Centered Dual CTA Row */}
          <div
            style={heroDelay(160)}
            className="studio-hero-enter-soft mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <SplitButton
              label="Explore Portfolio"
              variant="filled"
              size="m"
              icon={STUDIO_ICONS.portfolio}
              trailingLabel="More portfolio actions"
              groupLabel="Portfolio navigation actions"
              onClick={() => onNavigate('portfolio')}
              onSelect={handleSplitSelect}
            >
              <MenuItem value="resume" label="View Resume" icon={STUDIO_ICONS.resume} />
              <MenuItem value="contact" label="Hire Me" icon={STUDIO_ICONS.mail} />
            </SplitButton>

            <Button
              variant="outlined"
              shape="round"
              size="m"
              icon={STUDIO_ICONS.play}
              onClick={() => onOpenPortfolioItem(FEATURED_REEL)}
            >
              Watch Showreel
            </Button>
          </div>
        </div>

        {/* ==================================================================
            SPATIAL ORBITING PORTRAIT CENTERPIECE
           ================================================================== */}
        <div className="relative mx-auto mt-10 min-h-[410px] max-w-[1200px] sm:mt-12 sm:min-h-[490px] lg:mt-8 lg:min-h-[550px]">
          {/* Delicate Curved Hairline Bezier Connectors (Desktop) */}
          <svg
            viewBox="0 0 1200 550"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            {/* Left swooping arc from tilted card into portrait halo */}
            <path
              d="M 155 186 C 158 282, 232 328, 342 325"
              stroke="var(--mtrl-sys-color-outline-variant)"
              strokeWidth="1.15"
              style={heroDelay(420)}
              className="studio-hero-connector"
            />
            {/* Right swooping arc from portrait halo out to right tilted card */}
            <path
              d="M 858 326 C 966 330, 1044 282, 1058 198"
              stroke="var(--mtrl-sys-color-outline-variant)"
              strokeWidth="1.15"
              style={heroDelay(480)}
              className="studio-hero-connector"
            />
          </svg>

          {/* Left Outlying Tilted Editorial Card (Desktop) */}
          <div
            style={heroDelay(260)}
            className="studio-hero-enter absolute left-0 top-2 z-20 hidden hover:z-40 focus-within:z-40 lg:block xl:left-2"
          >
            <div className="studio-float-a">
              <button
                type="button"
                data-glow="amber"
                onPointerMove={handleCardPointerMove}
                onClick={() => {
                  onSelectPortfolioFilter('Images');
                  onNavigate('portfolio');
                }}
                style={
                  {
                    '--card-rest-transform': 'rotate(-5deg)',
                    '--card-hover-transform': 'rotate(0deg) translateY(-6px) scale(1.03)',
                  } as StudioStyle
                }
                className="studio-hero-float-card studio-hero-glow-card group block rounded-[26px] text-left"
              >
                {/* Minimalist waveform / timeline bars icon */}
                <div
                  className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-surface-container-high)] text-[var(--mtrl-sys-color-on-surface)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--mtrl-sys-color-primary-container)] group-hover:text-[var(--mtrl-sys-color-on-primary-container)]"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  >
                    <path d="M4 13v-2" />
                    <path d="M8 16V8" />
                    <path d="M12 19V5" />
                    <path d="M16 15V9" />
                    <path d="M20 13v-2" />
                  </svg>
                </div>
                <p className="studio-display text-[15.5px] font-semibold leading-snug text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:text-[var(--mtrl-sys-color-primary)]">
                  Turn concepts into punch.
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Brand identities, posters, packaging &amp; social kits.
                </p>
              </button>
            </div>
          </div>

          {/* Right Outlying Tilted Editorial Card (Desktop) */}
          <div
            style={heroDelay(360)}
            className="studio-hero-enter absolute right-0 top-6 z-20 hidden hover:z-40 focus-within:z-40 lg:block xl:right-2"
          >
            <div className="studio-float-b">
              <button
                type="button"
                data-glow="teal"
                onPointerMove={handleCardPointerMove}
                onClick={() => onNavigate('portfolio')}
                style={
                  {
                    '--card-rest-transform': 'rotate(5deg)',
                    '--card-hover-transform': 'rotate(0deg) translateY(-6px) scale(1.03)',
                  } as StudioStyle
                }
                className="studio-hero-float-card studio-hero-glow-card group block rounded-[26px] text-left"
              >
                {/* Overlapping tool stack monograms + plus circle */}
                <div className="mb-4 flex items-center -space-x-2">
                  {[
                    { label: 'Ps', bg: '#e50914', fg: '#ffffff' },
                    { label: 'Pr', bg: '#831010', fg: '#ffffff' },
                    { label: 'Ae', bg: '#564d4d', fg: '#ffffff' },
                  ].map((tool) => (
                    <span
                      key={tool.label}
                      style={{ backgroundColor: tool.bg, color: tool.fg }}
                      className="studio-mono inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border-2 border-[var(--mtrl-sys-color-surface)] text-[11px] font-semibold shadow-sm transition-transform duration-300 group-hover:scale-105"
                    >
                      {tool.label}
                    </span>
                  ))}
                  <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--mtrl-sys-color-outline-variant)] bg-[var(--mtrl-sys-color-surface-container-lowest)] text-xs font-semibold text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:border-[var(--mtrl-sys-color-tertiary)] group-hover:text-[var(--mtrl-sys-color-tertiary)]">
                    +
                  </span>
                </div>
                <p className="studio-display text-[15.5px] font-semibold leading-snug text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:text-[var(--mtrl-sys-color-tertiary)]">
                  Frames, built for every screen.
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                  9:16 Reels, 16:9 films &amp; print-ready deliverables.
                </p>
              </button>
            </div>
          </div>

          {/* Central Portrait + 3D Orbiting Halo Cards */}
          <div className="relative mx-auto flex max-w-[880px] flex-col items-center justify-end pt-6 sm:pt-12 lg:pt-16">
            {/* Soft Ambient Halo Behind Portrait */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 sm:h-[460px] sm:w-[460px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(229,9,20,0.22) 0%, rgba(131,16,16,0.16) 42%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* Back-Depth Translucent Halo Cards (Desktop & Tablet) */}
            <div
              style={heroDelay(260)}
              className="studio-hero-enter-soft pointer-events-none absolute left-[7%] top-[20%] hidden md:block"
              aria-hidden="true"
            >
              <div
                className="h-[104px] w-[140px] rounded-[22px] border border-[var(--studio-glass-border)] bg-[var(--mtrl-sys-color-surface-container)]/40 opacity-50 blur-[0.5px]"
                style={{ transform: 'perspective(900px) rotateY(32deg) rotateZ(-8deg)' }}
              />
            </div>
            <div
              style={heroDelay(320)}
              className="studio-hero-enter-soft pointer-events-none absolute right-[7%] top-[16%] hidden md:block"
              aria-hidden="true"
            >
              <div
                className="h-[104px] w-[134px] rounded-[22px] border border-[var(--studio-glass-border)] bg-[var(--mtrl-sys-color-surface-container)]/40 opacity-50 blur-[0.5px]"
                style={{ transform: 'perspective(900px) rotateY(-32deg) rotateZ(8deg)' }}
              />
            </div>

            {/* Central Editorial Portrait */}
            <div
              style={heroDelay(120)}
              className="studio-hero-enter-soft relative z-10 h-[330px] w-[275px] overflow-hidden sm:h-[400px] sm:w-[335px] lg:h-[450px] lg:w-[380px]"
            >
              <img
                src={PROFILE.portraitUrl}
                alt={`${PROFILE.name} — Graphic Designer & Video Editor`}
                referrerPolicy="no-referrer"
                decoding="async"
                className="studio-hero-portrait-mask h-full w-full object-cover object-top"
              />
              {/* Bottom atmospheric dissolve into page canvas */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    'linear-gradient(to top, var(--mtrl-sys-color-background) 8%, transparent 100%)',
                }}
                aria-hidden="true"
              />
            </div>

            {/* ---- 3D ORBITING CARDS AROUND PORTRAIT (md+) ---- */}

            {/* 1. Upper-Left Frosted Feature Card — "Brand Design" */}
            <div
              style={heroDelay(200)}
              className="studio-hero-enter absolute left-[4%] top-[4%] z-20 hidden hover:z-40 focus-within:z-40 md:block lg:left-[9%] lg:top-[6%]"
            >
              <div className="studio-float-b">
                <button
                  type="button"
                  data-glow="amber"
                  onPointerMove={handleCardPointerMove}
                  onClick={() => {
                    onSelectPortfolioFilter('Images');
                    onNavigate('portfolio');
                  }}
                  style={
                    {
                      '--card-rest-transform': 'perspective(1000px) rotateY(15deg) rotateZ(-4deg)',
                      '--card-hover-transform':
                        'perspective(1000px) rotateY(4deg) rotateZ(-1deg) translateY(-5px) scale(1.045)',
                    } as StudioStyle
                  }
                  className="studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[22px] text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)] transition-transform duration-300 group-hover:scale-110">
                    <Palette className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 space-y-0.5">
                    <span className="studio-display block truncate text-[14.5px] font-semibold text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:text-[var(--mtrl-sys-color-primary)]">
                      Brand Design
                    </span>
                    <span className="block truncate text-[12px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                      Logos &amp; print systems
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* 2. Mid-Left Curved Artwork Thumbnail Card */}
            <div
              style={heroDelay(320)}
              className="studio-hero-enter absolute left-[0%] top-[38%] z-20 hidden hover:z-40 focus-within:z-40 md:block lg:left-[1%] lg:top-[39%]"
            >
              <div className="studio-float-c">
                <button
                  type="button"
                  data-glow="amber"
                  onPointerMove={handleCardPointerMove}
                  onClick={() => onOpenPortfolioItem(ORBIT_IMAGE_LEFT)}
                  aria-label={`Preview ${ORBIT_IMAGE_LEFT.title}`}
                  style={
                    {
                      '--card-rest-transform': 'perspective(950px) rotateY(22deg) rotateZ(-5deg)',
                      '--card-hover-transform':
                        'perspective(950px) rotateY(6deg) rotateZ(-1deg) translateY(-5px) scale(1.06)',
                    } as StudioStyle
                  }
                  className="studio-orbit-media-card studio-hero-glow-card group relative block h-[116px] w-[172px] rounded-[22px]"
                >
                  <img
                    src={ORBIT_IMAGE_LEFT.thumbnailUrl}
                    alt={ORBIT_IMAGE_LEFT.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="studio-mono absolute bottom-3 left-3.5 text-[10.5px] font-medium text-white/95">
                    Editorial Poster
                  </span>
                </button>
              </div>
            </div>

            {/* 3. Front-Left Overlapping Frosted Card — "Motion & Reels" */}
            <div
              style={heroDelay(400)}
              className="studio-hero-enter absolute bottom-[10%] left-[10%] z-30 hidden hover:z-40 focus-within:z-40 md:block lg:bottom-[12%] lg:left-[15%]"
            >
              <div className="studio-float-a">
                <button
                  type="button"
                  data-glow="teal"
                  onPointerMove={handleCardPointerMove}
                  onClick={() => {
                    onSelectPortfolioFilter('Videos');
                    onNavigate('portfolio');
                  }}
                  style={
                    {
                      '--card-rest-transform': 'perspective(1100px) rotateY(9deg) rotateZ(-2.5deg)',
                      '--card-hover-transform':
                        'perspective(1100px) rotateY(2deg) rotateZ(0deg) translateY(-5px) scale(1.045)',
                    } as StudioStyle
                  }
                  className="studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[24px] text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-tertiary-container)] text-[var(--mtrl-sys-color-on-tertiary-container)] transition-transform duration-300 group-hover:scale-110">
                    <Film className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 space-y-0.5">
                    <span className="studio-display block truncate text-[14.5px] font-semibold text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:text-[var(--mtrl-sys-color-tertiary)]">
                      Motion &amp; Reels
                    </span>
                    <span className="block truncate text-[12px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                      High-retention edits
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* 4. Mid-Right Frosted Feature Card — "Color Grading" */}
            <div
              style={heroDelay(290)}
              className="studio-hero-enter absolute right-[4%] top-[23%] z-30 hidden hover:z-40 focus-within:z-40 md:block lg:right-[7%] lg:top-[24%]"
            >
              <div className="studio-float-a">
                <button
                  type="button"
                  data-glow="dual"
                  onPointerMove={handleCardPointerMove}
                  onClick={() => onOpenPortfolioItem(COLOR_GRADE_ITEM)}
                  style={
                    {
                      '--card-rest-transform': 'perspective(1000px) rotateY(-16deg) rotateZ(3.5deg)',
                      '--card-hover-transform':
                        'perspective(1000px) rotateY(-4deg) rotateZ(1deg) translateY(-5px) scale(1.045)',
                    } as StudioStyle
                  }
                  className="studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[22px] text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-secondary-container)] text-[var(--mtrl-sys-color-on-secondary-container)] transition-transform duration-300 group-hover:scale-110">
                    <Sparkles className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 space-y-0.5">
                    <span className="studio-display block truncate text-[14.5px] font-semibold text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-200 group-hover:text-[var(--mtrl-sys-color-primary)]">
                      Color Grading
                    </span>
                    <span className="block truncate text-[12px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                      Cinematic darkroom looks
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* 5. Lower-Right Curved Reel Frame Card (Desktop & Tablet only so mobile doesn't decode background video) */}
            {isMdUp && (
              <div
                style={heroDelay(440)}
                className="studio-hero-enter absolute bottom-[8%] right-[1%] z-20 hidden hover:z-40 focus-within:z-40 md:block lg:bottom-[10%] lg:right-[3%]"
              >
                <div className="studio-float-b">
                  <button
                    type="button"
                    data-glow="teal"
                    onPointerMove={handleCardPointerMove}
                    onClick={() => onOpenPortfolioItem(ORBIT_VIDEO_RIGHT)}
                    aria-label={`Play ${ORBIT_VIDEO_RIGHT.title}`}
                    style={
                      {
                        '--card-rest-transform': 'perspective(950px) rotateY(-20deg) rotateZ(3.5deg)',
                        '--card-hover-transform':
                          'perspective(950px) rotateY(-5deg) rotateZ(1deg) translateY(-5px) scale(1.06)',
                      } as StudioStyle
                    }
                    className="studio-orbit-media-card studio-hero-glow-card group relative block h-[118px] w-[174px] rounded-[22px]"
                  >
                    <video
                      src={`${ORBIT_VIDEO_RIGHT.mediaUrl}#t=0.5`}
                      muted
                      playsInline
                      autoPlay
                      loop
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute right-3 top-3 flex h-7.5 w-7.5 items-center justify-center rounded-full bg-black/75 text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--mtrl-sys-color-tertiary)] group-hover:text-[var(--mtrl-sys-color-on-tertiary)]">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                    <span className="studio-mono absolute bottom-3 left-3.5 text-[10.5px] font-medium text-white/95">
                      Showreel · {ORBIT_VIDEO_RIGHT.duration}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom-Left Editorial Proof Anchor (md+) */}
          <div
            style={heroDelay(490)}
            className="studio-hero-enter-soft absolute bottom-2 left-0 z-20 hidden flex-col items-start gap-2.5 md:flex xl:left-2"
          >
            <span
              className="block h-px w-6 bg-[var(--mtrl-sys-color-outline-variant)]"
              aria-hidden="true"
            />
            <p className="max-w-[180px] text-xs leading-snug text-[var(--mtrl-sys-color-on-surface-variant)]">
              Trusted by{' '}
              <strong className="font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                9+ brands &amp; creators
              </strong>{' '}
              across India.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              aria-label="Explore client work in portfolio"
              className="group flex items-center -space-x-2 pt-0.5 transition-transform hover:translate-x-0.5"
            >
              {PROOF_THUMBS.map((thumb) => (
                <img
                  key={thumb.src}
                  src={thumb.src}
                  alt={thumb.alt}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full border-2 border-[var(--mtrl-sys-color-background)] object-cover shadow-sm"
                />
              ))}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--mtrl-sys-color-outline-variant)] bg-[var(--mtrl-sys-color-surface-container-low)] text-xs font-semibold text-[var(--mtrl-sys-color-on-surface)] shadow-sm">
                +
              </span>
            </button>
          </div>

          {/* Bottom-Right Editorial Tagline Anchor (md+) */}
          <div
            style={heroDelay(530)}
            className="studio-hero-enter-soft absolute bottom-2 right-0 z-20 hidden flex-col items-end gap-2 text-right md:flex xl:right-2"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[var(--mtrl-sys-color-primary)]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z" />
            </svg>
            <span
              className="block h-px w-6 bg-[var(--mtrl-sys-color-outline-variant)]"
              aria-hidden="true"
            />
            <p className="text-xs leading-snug text-[var(--mtrl-sys-color-on-surface-variant)]">
              Less noise.
              <br />
              <span className="font-medium text-[var(--mtrl-sys-color-on-surface)]">
                More story.
              </span>
            </p>
            <span className="studio-mono text-[10.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
              Kolkata · IST
            </span>
          </div>

          {/* Mobile Compact Interactive Orbit Bento Cards (< md) */}
          <div className="mt-6 grid grid-cols-2 gap-3.5 md:hidden">
            <button
              type="button"
              data-glow="amber"
              style={heroDelay(200)}
              onPointerMove={handleCardPointerMove}
              onClick={() => {
                onSelectPortfolioFilter('Images');
                onNavigate('portfolio');
              }}
              className="studio-hero-enter studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[20px] text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)] transition-transform duration-300 group-hover:scale-110">
                <Palette className="h-4 w-4" />
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="studio-display block truncate text-[13px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Brand Design
                </span>
                <span className="block truncate text-[11.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Logos &amp; print
                </span>
              </span>
            </button>

            <button
              type="button"
              data-glow="teal"
              style={heroDelay(275)}
              onPointerMove={handleCardPointerMove}
              onClick={() => {
                onSelectPortfolioFilter('Videos');
                onNavigate('portfolio');
              }}
              className="studio-hero-enter studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[20px] text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-tertiary-container)] text-[var(--mtrl-sys-color-on-tertiary-container)] transition-transform duration-300 group-hover:scale-110">
                <Film className="h-4 w-4" />
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="studio-display block truncate text-[13px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Motion &amp; Reels
                </span>
                <span className="block truncate text-[11.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                  9:16 &amp; 16:9 cuts
                </span>
              </span>
            </button>

            <button
              type="button"
              data-glow="dual"
              style={heroDelay(350)}
              onPointerMove={handleCardPointerMove}
              onClick={() => onOpenPortfolioItem(COLOR_GRADE_ITEM)}
              className="studio-hero-enter studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[20px] text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-secondary-container)] text-[var(--mtrl-sys-color-on-secondary-container)] transition-transform duration-300 group-hover:scale-110">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="studio-display block truncate text-[13px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Color Grading
                </span>
                <span className="block truncate text-[11.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Darkroom LUTs
                </span>
              </span>
            </button>

            <button
              type="button"
              data-glow="amber"
              style={heroDelay(425)}
              onPointerMove={handleCardPointerMove}
              onClick={() => onOpenPortfolioItem(ORBIT_VIDEO_RIGHT)}
              className="studio-hero-enter studio-orbit-glass studio-hero-glow-card group flex items-center rounded-[20px] text-left"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-primary)] text-[var(--mtrl-sys-color-on-primary)] transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
              <span className="min-w-0 space-y-0.5">
                <span className="studio-display block truncate text-[13px] font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Latest Reel
                </span>
                <span className="block truncate text-[11.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                  {ORBIT_VIDEO_RIGHT.duration} preview
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2. EDITORIAL ABOUT ME & STUDIO STATS STRIP
         ==================================================================== */}
      <div style={heroDelay(500)} className="studio-hero-enter mt-8 sm:mt-12">
        <Card variant="filled" fullWidth noRipple className="studio-tonal-card studio-hero-bento-card">
          <div
            onPointerMove={handleCardPointerMove}
            className="group relative overflow-hidden rounded-[24px] p-6 sm:p-8"
          >
            {/* Subtle Cursor-Following Radial Spotlight Inside About Bento Card */}
            <div
              aria-hidden="true"
              className="studio-bento-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="space-y-3 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <h2 className="studio-display text-lg font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    About Me
                  </h2>
                  <span aria-hidden="true" className="text-[var(--mtrl-sys-color-outline)]">
                    ·
                  </span>
                  <span className="studio-mono text-[var(--mtrl-sys-color-tertiary)]">
                    {PROFILE.availability}
                  </span>
                  <span aria-hidden="true" className="text-[var(--mtrl-sys-color-outline)]">
                    ·
                  </span>
                  <span className="studio-mono text-[var(--mtrl-sys-color-on-surface-variant)]">
                    {PROFILE.birthdayShort}
                  </span>
                </div>

                <p className="text-[14.5px] leading-[1.7] text-[var(--mtrl-sys-color-on-surface-variant)] sm:text-[15px]">
                  {PROFILE.bio}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                  <span className="studio-mono">{PROFILE.email}</span>
                  <span aria-hidden="true">·</span>
                  <span className="studio-mono">{PROFILE.phone}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 border-t border-[var(--mtrl-sys-color-outline-variant)]/40 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {/* Key Studio Numbers */}
                <div className="flex items-center gap-6">
                  <div>
                    <div className="studio-mono text-2xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                      {PORTFOLIO_ITEMS.length}+
                    </div>
                    <div className="text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                      Curated Works
                    </div>
                  </div>
                  <div
                    className="h-9 w-px bg-[var(--mtrl-sys-color-outline-variant)]/50"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="studio-mono text-2xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                      4+ yrs
                    </div>
                    <div className="text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                      Design &amp; Motion
                    </div>
                  </div>
                  <div
                    className="h-9 w-px bg-[var(--mtrl-sys-color-outline-variant)]/50"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="studio-mono text-2xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                      9+
                    </div>
                    <div className="text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                      Client Brands
                    </div>
                  </div>
                </div>

                {/* Interactive M3 AssistChip Quick-Filters */}
                <Chips
                  ariaLabel="Creator disciplines and location"
                  onClick={(event) => {
                    const path = event.nativeEvent.composedPath();
                    for (const node of path) {
                      if (node instanceof HTMLElement) {
                        const text = (node.textContent ?? '').trim();
                        if (text === 'LakeTown, Kolkata') {
                          handleChipClick('location');
                          return;
                        }
                        if (text === 'Graphic Designer') {
                          handleChipClick('graphic-designer');
                          return;
                        }
                        if (text === 'Video Editor') {
                          handleChipClick('video-editor');
                          return;
                        }
                      }
                    }
                  }}
                >
                  <Chip
                    variant="assist"
                    value="graphic-designer"
                    label="Graphic Designer"
                    icon={STUDIO_ICONS.palette}
                  />
                  <Chip
                    variant="assist"
                    value="video-editor"
                    label="Video Editor"
                    icon={STUDIO_ICONS.film}
                  />
                  <Chip
                    variant="assist"
                    value="location"
                    label="LakeTown, Kolkata"
                    icon={STUDIO_ICONS.mapPin}
                  />
                </Chips>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
