import { useRef, useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import AfterEffects from '@thesvg/react/after-effects';
import Figma from '@thesvg/react/figma';
import Lightroom from '@thesvg/react/lightroom';
import Notion from '@thesvg/react/notion';
import Photoshop from '@thesvg/react/photoshop';
import Premiere from '@thesvg/react/premiere';
import {
  Button,
  Card,
  Chip,
  Chips,
  Dialog,
  IconButton,
} from 'material/react';
import { CLIENTS, TOOLS, type ClientItem, type ToolItem } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

function ToolBrandLogo({ toolId, className = 'h-9 w-9' }: { toolId: string; className?: string }) {
  switch (toolId) {
    case 'photoshop':
      return <Photoshop className={className} aria-hidden="true" />;
    case 'premiere-pro':
      return <Premiere className={className} aria-hidden="true" />;
    case 'after-effects':
      return <AfterEffects className={className} aria-hidden="true" />;
    case 'lightroom':
      return <Lightroom className={className} aria-hidden="true" />;
    case 'figma':
      return <Figma className={className} aria-hidden="true" />;
    case 'notion':
      return <Notion className={`${className} text-[var(--mtrl-sys-color-on-surface)]`} aria-hidden="true" />;
    default:
      return null;
  }
}

function ClientBrandCard({ client }: { client: ClientItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={client.website}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${client.name} website (${client.websiteLabel})`}
      className="group block w-[272px] shrink-0 snap-start rounded-[24px] focus-visible:outline-none sm:w-[300px]"
    >
      <Card
        variant="filled"
        clickable
        fullWidth
        className="studio-tonal-card studio-card-hover h-full"
      >
        <div className="flex h-full flex-col justify-between gap-4 p-4">
          {/* Pure black stage so metallic gold client logos stay crisp in light & dark mode */}
          <div className="relative flex h-[138px] items-center justify-center overflow-hidden rounded-[16px] border border-[#564d4d]/45 bg-black px-3 py-2 shadow-inner">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(240px circle at 50% 25%, rgba(229, 9, 20, 0.22), transparent 72%)',
              }}
            />
            {!imgFailed ? (
              <img
                src={client.logoUrl}
                alt={`${client.name} logo`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="relative z-10 h-24 w-full max-w-[236px] object-contain transition-transform duration-300 md:group-hover:scale-[1.06]"
              />
            ) : (
              <span className="studio-display relative z-10 text-2xl font-bold tracking-tight text-[#e50914]">
                {client.monogram}
              </span>
            )}
            <span
              className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-all duration-200 group-hover:border-[#e50914]/60 group-hover:bg-[#e50914]/20 group-hover:text-[#ff4d55]"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="space-y-1 px-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="studio-display truncate text-[15.5px] font-semibold text-[var(--mtrl-sys-color-on-surface)] transition-colors group-hover:text-[var(--mtrl-sys-color-primary)]">
                {client.name}
              </h3>
            </div>
            <p className="studio-mono truncate text-[11px] text-[var(--mtrl-sys-color-on-surface-variant)]">
              {client.category}
            </p>
            <div className="flex items-center gap-1.5 pt-1 text-[11.5px] font-medium text-[var(--mtrl-sys-color-tertiary)]">
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="studio-mono truncate group-hover:underline">
                {client.websiteLabel}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </a>
  );
}

export function ToolsClientsSection() {
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);
  const clientsTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollClients = (direction: 'prev' | 'next') => {
    const track = clientsTrackRef.current;
    if (!track) return;
    const step = Math.max(296, Math.round(track.clientWidth * 0.72));
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-label="Creative Tools and Clients" className="space-y-14 pt-14 sm:pt-18">
      {/* Creative Tools — Toolkit & Workflow */}
      <div>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-primary)]">
              TOOLKIT &amp; WORKFLOW
            </p>
            <h2 className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-3xl">
              Creative Suite
            </h2>
          </div>

          <p className="max-w-md text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
            Industry-standard design, editing, grading, and production tools — select any app to
            inspect my workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool, idx) => (
            <Card
              key={tool.id}
              variant="filled"
              clickable
              fullWidth
              ariaLabel={`Inspect ${tool.name} workflow`}
              className={`studio-card-hover group cursor-pointer ${
                idx % 2 === 1 ? 'studio-tonal-card-high' : 'studio-tonal-card'
              }`}
              onClick={() => setSelectedTool(tool)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedTool(tool);
                }
              }}
            >
              <div className="flex h-full flex-col justify-between gap-5 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container-low)]/80 p-2.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.04]"
                    style={{
                      boxShadow: `0 8px 22px -12px ${tool.accentColor}66`,
                    }}
                  >
                    <ToolBrandLogo toolId={tool.id} className="h-11 w-11" />
                  </div>

                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container)]/70 text-[var(--mtrl-sys-color-on-surface-variant)] transition-colors duration-200 group-hover:border-[var(--mtrl-sys-color-primary)]/50 group-hover:text-[var(--mtrl-sys-color-primary)]"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="studio-display text-lg font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    {tool.name}
                  </h3>
                  <p className="studio-mono text-[11.5px] font-medium text-[var(--mtrl-sys-color-primary)]">
                    {tool.role}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                    {tool.summary}
                  </p>
                </div>

                <div className="border-t border-[var(--mtrl-sys-color-outline-variant)]/35 pt-3 text-[11.5px] text-[var(--mtrl-sys-color-on-surface-variant)]">
                  {tool.deliverables.slice(0, 3).join(' · ')}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Clients & Brands Showcase */}
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-tertiary)]">
              SELECTED COLLABORATIONS
            </p>
            <h2 className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-3xl">
              Clients &amp; Brands
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="studio-mono mr-1 hidden text-xs text-[var(--mtrl-sys-color-on-surface-variant)] sm:inline">
              {CLIENTS.length} brands · click any card to visit website
            </span>
            <IconButton
              variant="outlined"
              size="s"
              icon={STUDIO_ICONS.chevronLeft}
              ariaLabel="Previous clients"
              onClick={() => scrollClients('prev')}
            />
            <IconButton
              variant="outlined"
              size="s"
              icon={STUDIO_ICONS.chevronRight}
              ariaLabel="Next clients"
              onClick={() => scrollClients('next')}
            />
          </div>
        </div>

        <div className="studio-glass-panel rounded-[26px] p-3 sm:p-4">
          <div
            ref={clientsTrackRef}
            aria-label="Client roster showcase"
            className="studio-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth p-1"
          >
            {CLIENTS.map((client) => (
              <ClientBrandCard key={client.id} client={client} />
            ))}
          </div>
        </div>
      </div>

      {/* Tool Workflow Detail Dialog */}
      <Dialog
        open={selectedTool !== null}
        closeButton
        divider
        size="medium"
        headline={selectedTool?.name ?? ''}
        subtitle={selectedTool?.role ?? ''}
        ariaLabel={selectedTool ? `${selectedTool.name} workflow details` : 'Tool details'}
        onClose={() => setSelectedTool(null)}
        actions={
          <Button variant="filled" shape="round" onClick={() => setSelectedTool(null)}>
            Got it
          </Button>
        }
      >
        {selectedTool && (
          <div className="space-y-5 py-1">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container)] p-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--studio-rim-border)] bg-[var(--mtrl-sys-color-surface-container-low)] p-2.5"
                style={{
                  boxShadow: `0 8px 20px -10px ${selectedTool.accentColor}66`,
                }}
              >
                <ToolBrandLogo toolId={selectedTool.id} className="h-11 w-11" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                {selectedTool.summary}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="studio-display text-sm font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                How I use it in production
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                {selectedTool.workflowDetails}
              </p>
            </div>

            <div className="space-y-2">
              <p className="studio-mono text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                KEY DELIVERABLES
              </p>
              <Chips ariaLabel={`${selectedTool.name} deliverables`}>
                {selectedTool.deliverables.map((item) => (
                  <Chip key={item} variant="assist" label={item} selectable="false" />
                ))}
              </Chips>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
