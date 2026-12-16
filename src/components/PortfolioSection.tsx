import { useMemo, useState } from 'react';
import { Film, Play } from 'lucide-react';
import {
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Card,
  Search,
} from 'material/react';
import { PORTFOLIO_ITEMS, type PortfolioCategory, type PortfolioItem } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

export type PortfolioFilter = 'All' | PortfolioCategory;

interface PortfolioSectionProps {
  filter: PortfolioFilter;
  onFilterChange: (next: PortfolioFilter) => void;
  onOpenItem: (item: PortfolioItem, filteredList: PortfolioItem[]) => void;
}

function aspectClass(aspect: PortfolioItem['aspectRatio']): string {
  switch (aspect) {
    case 'tall':
      return 'aspect-[9/16]';
    case 'portrait':
      return 'aspect-[4/5]';
    case 'square':
      return 'aspect-square';
    case 'landscape':
      return 'aspect-[3/2]';
  }
}

function isNativeVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

interface GalleryTileProps {
  item: PortfolioItem;
  onSelect: () => void;
}

function GalleryTile({ item, onSelect }: GalleryTileProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const isNativeVideo = isNativeVideoUrl(item.thumbnailUrl);

  return (
    <div className="studio-gallery-tile mb-5 break-inside-avoid">
      <Card
        variant="filled"
        clickable
        fullWidth
        ariaLabel={`Inspect ${item.title} — ${item.subCategory}`}
        className="studio-gallery-card studio-card-hover group cursor-pointer"
        onClick={(e) => {
          e.currentTarget.querySelector('video')?.pause();
          onSelect();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.querySelector('video')?.pause();
            onSelect();
          }
        }}
        media={
          <div className="flex flex-col">
            <div
              className={`relative w-full overflow-hidden bg-black ${aspectClass(item.aspectRatio)}`}
            >
              {/* Lightweight static surface placeholder while lazy image enters viewport */}
              {!loaded && !errored && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--mtrl-sys-color-surface-container-high)]"
                >
                  <span className="h-8 w-8 rounded-full border-2 border-[var(--mtrl-sys-color-outline-variant)]/50 border-t-[var(--mtrl-sys-color-primary)]/70" />
                </div>
              )}

              {!errored ? (
                isNativeVideo ? (
                  <video
                    src={`${item.thumbnailUrl}#t=0.5`}
                    muted
                    playsInline
                    loop
                    preload="metadata"
                    onLoadedMetadata={() => setLoaded(true)}
                    onLoadedData={() => setLoaded(true)}
                    onError={() => {
                      setErrored(true);
                      setLoaded(true);
                    }}
                    onMouseEnter={(e) => {
                      void e.currentTarget.play().catch(() => {});
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause();
                    }}
                    className={`h-full w-full object-cover transition-opacity duration-300 md:transition-transform md:duration-500 md:group-hover:scale-[1.03] ${
                      loaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ) : (
                  <img
                    src={item.thumbnailUrl}
                    alt={`${item.title} — ${item.subCategory}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    onError={() => {
                      setErrored(true);
                      setLoaded(true);
                    }}
                    className={`h-full w-full object-cover transition-opacity duration-300 md:transition-transform md:duration-500 md:group-hover:scale-[1.04] ${
                      loaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--mtrl-sys-color-surface-container)] to-[var(--mtrl-sys-color-surface-container-highest)] p-6 text-center">
                  <Film className="h-8 w-8 text-[var(--mtrl-sys-color-primary)]" aria-hidden="true" />
                  <p className="studio-display text-sm font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    {item.title}
                  </p>
                </div>
              )}

              {/* Video Crimson Badge + Mono Duration Chip */}
              {item.category === 'Videos' && (
                <>
                  <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-full bg-[var(--mtrl-sys-color-primary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--mtrl-sys-color-on-primary)] shadow-md">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Reel</span>
                  </div>

                  {item.duration && (
                    <div className="studio-mono pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-full border border-white/15 bg-black/85 px-2.5 py-1 text-[11px] font-medium text-white">
                      {item.duration}
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white shadow-xl transition-transform duration-200 md:group-hover:scale-110 group-hover:bg-[var(--mtrl-sys-color-primary)]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Clean Footer Caption Bar Below Artwork so posters & ads stay unobstructed */}
            <div className="border-t border-[var(--studio-rim-border)] px-4 py-3.5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                <span className="font-semibold text-[var(--mtrl-sys-color-primary)]">
                  {item.subCategory}
                </span>
                <span className="studio-mono">{item.year}</span>
              </div>
              <h3 className="studio-display mt-1 text-[15px] font-semibold leading-snug text-[var(--mtrl-sys-color-on-surface)]">
                {item.title}
              </h3>
            </div>
          </div>
        }
      />
    </div>
  );
}

export function PortfolioSection({
  filter,
  onFilterChange,
  onOpenItem,
}: PortfolioSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    const images = PORTFOLIO_ITEMS.filter((i) => i.category === 'Images').length;
    const videos = PORTFOLIO_ITEMS.filter((i) => i.category === 'Videos').length;
    return { all: PORTFOLIO_ITEMS.length, images, videos };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_ITEMS.filter((item) => {
      if (filter !== 'All' && item.category !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.toolsUsed.some((tool) => tool.toLowerCase().includes(q))
      );
    });
  }, [filter, searchQuery]);

  const handleGroupChange = (event: CustomEvent<{ value: string | string[] | null }>) => {
    const val = event.detail?.value;
    if (val === 'All' || val === 'Images' || val === 'Videos') {
      onFilterChange(val);
    }
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-24 pt-16 sm:pt-20"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-primary)]">
            SELECTED ARCHIVE
          </p>
          <h2
            id="portfolio-heading"
            className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-4xl"
          >
            Portfolio Showcase
          </h2>
        </div>
        <p className="studio-mono text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
          Showing {filteredItems.length} of {counts.all} works · Click any piece to inspect
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="studio-glass-panel studio-no-scrollbar mb-8 flex flex-col gap-4 rounded-[24px] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="studio-no-scrollbar overflow-x-auto sm:overflow-visible">
          <ButtonGroup
            variant="connected"
            selection="single"
            required
            size="s"
            value={filter}
            ariaLabel="Filter portfolio by category"
            onChange={handleGroupChange}
          >
            <ButtonGroupItem value="All" label={`All (${counts.all})`} />
            <ButtonGroupItem
              value="Images"
              label={`Images (${counts.images})`}
              icon={STUDIO_ICONS.image}
            />
            <ButtonGroupItem
              value="Videos"
              label={`Videos (${counts.videos})`}
              icon={STUDIO_ICONS.video}
            />
          </ButtonGroup>
        </div>

        <div className="w-full lg:max-w-sm">
          <Search
            variant="bar"
            fullWidth
            noExpandOnFocus
            placeholder="Search title, category, or tool..."
            value={searchQuery}
            leadingIcon={STUDIO_ICONS.search}
            ariaLabel="Search portfolio projects"
            onInput={(event) => setSearchQuery(event.detail?.value ?? '')}
            onChange={(event) => setSearchQuery(event.detail?.value ?? '')}
          />
        </div>
      </div>

      {/* Responsive Masonry / Bento Gallery Grid */}
      {filteredItems.length > 0 ? (
        <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
          {filteredItems.map((item) => (
            <GalleryTile
              key={item.id}
              item={item}
              onSelect={() => onOpenItem(item, filteredItems)}
            />
          ))}
        </div>
      ) : (
        <Card variant="filled" fullWidth noRipple className="studio-tonal-card">
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <p className="studio-display text-xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
              No matching works found
            </p>
            <p className="max-w-md text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
              Try searching for a tool like &ldquo;Photoshop&rdquo;, &ldquo;Premiere&rdquo;, or
              reset your category filter to view all {counts.all} pieces.
            </p>
            <Button
              variant="filled"
              shape="round"
              onClick={() => {
                setSearchQuery('');
                onFilterChange('All');
              }}
            >
              Reset Filters
            </Button>
          </div>
        </Card>
      )}
    </section>
  );
}
