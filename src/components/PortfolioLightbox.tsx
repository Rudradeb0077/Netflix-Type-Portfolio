import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  BottomSheet,
  Button,
  Chip,
  Chips,
  Dialog,
  IconButton,
  Tooltip,
} from 'material/react';
import type { PortfolioItem } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

interface PortfolioLightboxProps {
  items: PortfolioItem[];
  currentIndex: number;
  open: boolean;
  themeMode: 'dark' | 'light';
  onClose: () => void;
  onNavigateIndex: (nextIndex: number) => void;
}

function parseDurationSeconds(duration?: string): number {
  if (!duration) return 30;
  const parts = duration.split(':').map(Number);
  if (parts.length === 2 && parts.every(Number.isFinite)) {
    return parts[0] * 60 + parts[1];
  }
  return 30;
}

function formatSeconds(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function isNativeVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

function isDriveEmbedUrl(url: string): boolean {
  return /drive\.google\.com\/file\/d\/[^/]+\/preview/i.test(url);
}

function stopNativeVideo(el: HTMLVideoElement | null, releaseSource = false): void {
  if (!el) return;
  try {
    el.pause();
    el.currentTime = 0;
    if (releaseSource) {
      el.removeAttribute('src');
      el.load();
    }
  } catch {
    // Ignore media teardown errors if element was already detached
  }
}

function stopEmbedFrame(el: HTMLIFrameElement | null): void {
  if (!el) return;
  try {
    el.src = 'about:blank';
  } catch {
    // Ignore iframe teardown errors
  }
}

export function PortfolioLightbox({
  items,
  currentIndex,
  open,
  onClose,
  onNavigateIndex,
}: PortfolioLightboxProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const item = items[currentIndex] ?? null;
  const isOpen = open && item !== null;
  const totalSeconds = parseDurationSeconds(item?.duration);

  const handleClose = useCallback(() => {
    stopNativeVideo(videoRef.current, true);
    stopEmbedFrame(iframeRef.current);
    setIsPlaying(false);
    setElapsed(0);
    onClose();
  }, [onClose]);

  // Track mobile vs desktop viewport for Dialog vs BottomSheet
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape)
  useEffect(() => {
    if (!isOpen || items.length === 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigateIndex((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigateIndex((currentIndex - 1 + items.length) % items.length);
      } else if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, items.length, currentIndex, onNavigateIndex, handleClose]);

  // Reset & guarantee video/embed stops on close, item switch, or unmount
  useEffect(() => {
    const videoEl = videoRef.current;
    const frameEl = iframeRef.current;
    if (!isOpen) {
      stopNativeVideo(videoEl, true);
      stopEmbedFrame(frameEl);
      setIsPlaying(false);
      setElapsed(0);
      return;
    }

    setElapsed(0);
    setIsPlaying(true);

    return () => {
      stopNativeVideo(videoEl, true);
      stopEmbedFrame(frameEl);
    };
  }, [item?.id, isOpen]);

  // Animated studio preview timecode ticker for video items without native mp4 or Drive embed
  useEffect(() => {
    if (
      !isOpen ||
      !item ||
      item.category !== 'Videos' ||
      isNativeVideoUrl(item.mediaUrl) ||
      isDriveEmbedUrl(item.mediaUrl)
    ) {
      return;
    }
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => (prev + 0.25 >= totalSeconds ? 0 : prev + 0.25));
    }, 250);
    return () => window.clearInterval(timer);
  }, [isOpen, item, isPlaying, totalSeconds]);

  const handlePrev = () => {
    if (items.length <= 1) return;
    onNavigateIndex((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (items.length <= 1) return;
    onNavigateIndex((currentIndex + 1) % items.length);
  };

  const lightboxBody = isOpen ? (
    <div className="space-y-5 rounded-[24px] bg-[var(--mtrl-sys-color-surface-container-low)] p-3 text-[var(--mtrl-sys-color-on-surface)] transition-colors duration-300 sm:p-5">
      {/* Top Meta Bar with Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
          <span className="font-semibold text-[var(--mtrl-sys-color-primary)]">
            {item.subCategory}
          </span>
          <span aria-hidden="true">·</span>
          <span className="studio-mono">{item.year}</span>
          {item.duration && (
            <>
              <span aria-hidden="true">·</span>
              <span className="studio-mono text-[var(--mtrl-sys-color-tertiary)]">
                {item.duration}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="studio-mono">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <IconButton
            id="lightbox-prev-btn"
            variant="tonal"
            size="s"
            icon={STUDIO_ICONS.chevronLeft}
            ariaLabel="Previous portfolio item"
            disabled={items.length <= 1}
            onClick={handlePrev}
          />
          <Tooltip for="lightbox-prev-btn" text="Previous (←)" position="bottom" />
          <IconButton
            id="lightbox-next-btn"
            variant="tonal"
            size="s"
            icon={STUDIO_ICONS.chevronRight}
            ariaLabel="Next portfolio item"
            disabled={items.length <= 1}
            onClick={handleNext}
          />
          <Tooltip for="lightbox-next-btn" text="Next (→)" position="bottom" />
        </div>
      </div>

      {/* Media Viewport */}
      <div className="relative overflow-hidden rounded-[20px] bg-black">
        {item.category === 'Videos' ? (
          isNativeVideoUrl(item.mediaUrl) ? (
            <video
              ref={videoRef}
              key={item.id}
              src={item.mediaUrl}
              poster={isNativeVideoUrl(item.thumbnailUrl) ? undefined : item.thumbnailUrl}
              controls
              autoPlay
              playsInline
              className="mx-auto max-h-[60vh] w-full object-contain"
            />
          ) : isDriveEmbedUrl(item.mediaUrl) ? (
            <iframe
              ref={iframeRef}
              key={item.id}
              src={item.mediaUrl}
              title={item.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className={
                item.aspectRatio === 'landscape'
                  ? 'mx-auto aspect-video max-h-[60vh] w-full border-0'
                  : 'mx-auto aspect-[9/16] h-[58vh] max-h-[60vh] w-auto max-w-full border-0'
              }
            />
          ) : (
            /* Interactive Studio Reel Player (automatically upgrades to native <video> when an MP4 URL is provided) */
            <div className="relative flex flex-col bg-black">
              <div className="relative flex max-h-[54vh] min-h-[280px] items-center justify-center overflow-hidden sm:min-h-[360px]">
                <img
                  src={item.mediaUrl}
                  alt={`${item.title} video reel preview`}
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  className={`max-h-[54vh] w-full object-contain transition-transform duration-700 ${
                    isPlaying ? 'studio-reel-playing' : ''
                  }`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
                  aria-hidden="true"
                />
                <div className="studio-mono absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-[11px] text-[#ff4d55] backdrop-blur-md">
                  {item.aspectRatio === 'portrait' || item.aspectRatio === 'tall'
                    ? '9:16 REEL PREVIEW'
                    : '16:9 FILM PREVIEW'}
                </div>

                {/* Center Play/Pause overlay button */}
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause reel preview' : 'Play reel preview'}
                  className="absolute inset-0 flex items-center justify-center bg-transparent focus-visible:outline-none"
                >
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full bg-[var(--mtrl-sys-color-primary)] text-[var(--mtrl-sys-color-on-primary)] shadow-xl transition-opacity duration-200 ${
                      isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    )}
                  </span>
                </button>
              </div>

              {/* Studio Timeline Scrubber Controls */}
              <div className="flex items-center gap-3 border-t border-[#564d4d]/40 bg-[#0d0b0b] px-4 py-3 text-white">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>

                <span className="studio-mono shrink-0 text-xs text-white/85">
                  {formatSeconds(elapsed)}
                </span>

                <input
                  type="range"
                  min={0}
                  max={totalSeconds}
                  step={0.25}
                  value={elapsed}
                  aria-label="Seek video preview timeline"
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-[var(--mtrl-sys-color-primary)]"
                />

                <span className="studio-mono shrink-0 text-xs text-white/60">
                  {item.duration ?? formatSeconds(totalSeconds)}
                </span>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )
        ) : (
          <img
            src={item.mediaUrl}
            alt={item.title}
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[58vh] w-full object-contain"
          />
        )}
      </div>

      {/* Description & Tools Used */}
      <div className="space-y-4">
        <p className="text-[15px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
          {item.description}
        </p>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <span className="studio-mono block text-[11px] text-[var(--mtrl-sys-color-on-surface-variant)]">
              TOOLS USED
            </span>
            <Chips ariaLabel="Tools used for this project">
              {item.toolsUsed.map((tool) => (
                <Chip key={tool} variant="assist" label={tool} selectable="false" />
              ))}
            </Chips>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  if (isMobile) {
    return (
      <BottomSheet
        open={isOpen}
        expanded={isOpen}
        modal
        headline={item?.title ?? 'Project Preview'}
        ariaLabel={item ? `${item.title} preview` : 'Project preview'}
        onClose={handleClose}
      >
        <div className="max-h-[82vh] overflow-y-auto px-3 pb-6 pt-2">
          {lightboxBody}
          <div className="mt-4 flex justify-end">
            <Button variant="tonal" shape="round" onClick={handleClose}>
              Close
            </Button>
          </div>
        </div>
      </BottomSheet>
    );
  }

  return (
    <Dialog
      open={isOpen}
      size="large"
      closeButton
      divider
      headline={item?.title ?? 'Project Preview'}
      subtitle={item ? `${item.category} · ${item.subCategory}` : ''}
      ariaLabel={item ? `${item.title} lightbox viewer` : 'Project lightbox viewer'}
      onClose={handleClose}
      onCancel={handleClose}
      actions={
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button variant="outlined" shape="round" size="s" onClick={handlePrev}>
              Previous
            </Button>
            <Button variant="outlined" shape="round" size="s" onClick={handleNext}>
              Next
            </Button>
          </div>
          <Button variant="filled" shape="round" size="s" onClick={handleClose}>
            Done
          </Button>
        </div>
      }
    >
      {lightboxBody}
    </Dialog>
  );
}
