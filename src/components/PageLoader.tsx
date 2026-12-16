import { useEffect, useRef, useState } from 'react';
import { LoadingIndicator } from 'material/react';
import { PROFILE } from '../data/portfolio';

interface PageLoaderProps {
  onExitStart?: () => void;
  onFinish?: () => void;
}

export function PageLoader({ onExitStart, onFinish }: PageLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>('visible');
  const onExitStartRef = useRef(onExitStart);
  const onFinishRef = useRef(onFinish);
  onExitStartRef.current = onExitStart;
  onFinishRef.current = onFinish;

  useEffect(() => {
    let cancelled = false;
    let exitStarted = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minDisplayMs = prefersReducedMotion ? 260 : 1050;
    const maxDisplayMs = prefersReducedMotion ? 450 : 1900;
    const exitDurationMs = prefersReducedMotion ? 160 : 420;

    let exitTimer: number | undefined;

    const beginExit = () => {
      if (cancelled || exitStarted) return;
      exitStarted = true;
      setPhase('exiting');
      onExitStartRef.current?.();
      exitTimer = window.setTimeout(() => {
        if (!cancelled) {
          setPhase('done');
          onFinishRef.current?.();
        }
      }, exitDurationMs);
    };

    const minDelayPromise = new Promise<void>((resolve) => {
      window.setTimeout(resolve, minDisplayMs);
    });

    const fontsReadyPromise =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const windowLoadPromise =
      typeof document !== 'undefined' && document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true });
          });

    // Ensure loader finishes promptly even on slow connections
    const safetyTimer = window.setTimeout(beginExit, maxDisplayMs);

    Promise.all([minDelayPromise, fontsReadyPromise, windowLoadPromise]).then(() => {
      window.clearTimeout(safetyTimer);
      beginExit();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      if (exitTimer !== undefined) {
        window.clearTimeout(exitTimer);
      }
    };
  }, []);

  if (phase === 'done') {
    return null;
  }

  const isExiting = phase === 'exiting';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      aria-label="Loading portfolio"
      className={`studio-page-loader fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 ${
        isExiting ? 'studio-page-loader--exiting pointer-events-none' : ''
      }`}
    >
      {/* Cinema crimson ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[440px] sm:w-[440px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,9,20,0.26) 0%, rgba(131,16,16,0.2) 48%, transparent 72%)',
        }}
      />

      {/* Centered Material 3 Expressive Loading Indicator Stage */}
      <div className="studio-loader-stage relative z-10 flex flex-col items-center text-center">
        <div className="studio-loader-halo relative flex items-center justify-center rounded-full p-4">
          <LoadingIndicator
            contained
            size={76}
            ariaLabel={`Loading ${PROFILE.name} portfolio`}
            className="studio-loading-indicator"
          />
        </div>

        <p className="studio-display mt-6 text-lg font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-xl">
          {PROFILE.name}
        </p>

        <div className="studio-mono mt-1.5 flex items-center gap-2 text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
          <span>Graphic Design</span>
          <span aria-hidden="true">·</span>
          <span>Video Editing</span>
          <span aria-hidden="true">·</span>
          <span>Kolkata</span>
        </div>
      </div>
    </div>
  );
}
