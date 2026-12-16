import type { ReactNode } from 'react';
import {
  AppBar,
  Badge,
  FabMenu,
  FabMenuItem,
  IconButton,
  NavigationBar,
  NavigationBarItem,
  Tooltip,
} from 'material/react';
import { PROFILE } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

export type SectionId = 'about' | 'portfolio' | 'resume' | 'contact';

interface StudioShellProps {
  activeSection: SectionId;
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (section: SectionId) => void;
  onQuickAction: (action: 'email' | 'call' | 'portfolio' | 'contact') => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: SectionId;
  label: string;
  icon: string;
  selectedIcon: string;
}> = [
  {
    id: 'about',
    label: 'About',
    icon: STUDIO_ICONS.about,
    selectedIcon: STUDIO_ICONS.aboutFilled,
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: STUDIO_ICONS.portfolio,
    selectedIcon: STUDIO_ICONS.portfolioFilled,
  },
  {
    id: 'resume',
    label: 'Resume',
    icon: STUDIO_ICONS.resume,
    selectedIcon: STUDIO_ICONS.resumeFilled,
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: STUDIO_ICONS.contact,
    selectedIcon: STUDIO_ICONS.contactFilled,
  },
];

export function StudioShell({
  activeSection,
  themeMode,
  onToggleTheme,
  onNavigate,
  onQuickAction,
  children,
}: StudioShellProps) {
  const handleNavChange = (event: CustomEvent<{ value: string }>) => {
    const val = event.detail?.value as SectionId | undefined;
    if (val && ['about', 'portfolio', 'resume', 'contact'].includes(val)) {
      onNavigate(val);
    }
  };

  const handleFabSelect = (event: CustomEvent<{ value: string }>) => {
    const val = event.detail?.value;
    if (val === 'email' || val === 'call' || val === 'portfolio' || val === 'contact') {
      onQuickAction(val);
    }
  };

  const themeIcon = themeMode === 'dark' ? STUDIO_ICONS.sun : STUDIO_ICONS.moon;
  const themeTooltip =
    themeMode === 'dark' ? 'Switch to Editorial Light Mode' : 'Switch to Darkroom Mode';

  return (
    <div className="relative min-h-screen w-full">
      {/* Main Content Wrapper */}
      <div className="studio-shell-content flex min-h-screen flex-col">
        {/* Sticky Top AppBar with .studio-glass */}
        <header className="studio-glass sticky top-0 z-30 border-b border-[var(--studio-glass-border)]">
          <div className="mx-auto max-w-[1260px] px-3 sm:px-6 lg:px-8">
            <AppBar
              type="small"
              noScroll
              ariaLabel="Rudradeb Sinha Roy portfolio header"
              className="studio-app-bar"
              trailing={
                <div className="flex items-center gap-3">
                  <div
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--mtrl-sys-color-outline-variant)]/50 bg-[var(--mtrl-sys-color-surface-container)]/80 px-3 py-1.5"
                    aria-label={PROFILE.availability}
                  >
                    <Badge color="success" variant="small" />
                    <span className="studio-mono whitespace-nowrap text-[11px] font-medium text-[var(--mtrl-sys-color-on-surface)]">
                      Available
                    </span>
                  </div>

                  <IconButton
                    id="appbar-theme-toggle"
                    variant="standard"
                    size="s"
                    icon={themeIcon}
                    ariaLabel={themeTooltip}
                    onClick={onToggleTheme}
                  />
                  <Tooltip for="appbar-theme-toggle" text={themeTooltip} position="bottom" />
                </div>
              }
            >
              <button
                type="button"
                aria-label={`${PROFILE.wordmark} — Back to top`}
                onClick={() => onNavigate('about')}
                className="inline-flex shrink-0 items-center bg-transparent p-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtrl-sys-color-primary)]"
              >
                <img
                  src="/assets/aistudio/deb_f5f9d1d1.png"
                  alt={PROFILE.wordmark}
                  className="h-7 w-auto object-contain sm:h-8"
                />
              </button>
            </AppBar>
          </div>
        </header>

        {/* Page Sections */}
        <main className="mx-auto w-full max-w-[1260px] flex-1 px-4 sm:px-6 lg:px-8">
          {children}
        </main>

        {/* Quiet Studio Footer */}
        <footer className="mx-auto mt-20 w-full max-w-[1260px] border-t border-[var(--mtrl-sys-color-outline-variant)]/40 px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
              <span className="studio-display font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                {PROFILE.wordmark}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>Kolkata, India</span>
            </div>
            <p className="studio-mono text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </footer>
      </div>

      {/* Unified Floating NavigationBar Dock (Desktop & Mobile) */}
      <nav
        aria-label="Primary floating navigation"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6 sm:px-6"
      >
        <div className="studio-floating-dock pointer-events-auto w-full max-w-[460px] overflow-hidden rounded-full px-2 py-0.5 md:w-fit md:max-w-[calc(100vw-48px)] md:px-3 md:py-1">
          <NavigationBar
            value={activeSection}
            itemLayout="auto"
            ariaLabel="Primary sections"
            className="studio-floating-nav-bar"
            onChange={handleNavChange}
          >
            {NAV_ITEMS.map((item) => (
              <NavigationBarItem
                key={item.id}
                value={item.id}
                label={item.label}
                icon={item.icon}
                selectedIcon={item.selectedIcon}
              />
            ))}
          </NavigationBar>
        </div>
      </nav>

      {/* Floating FABMenu in bottom-right */}
      <div className="fixed bottom-24 right-4 z-40 lg:bottom-6 lg:right-7">
        <FabMenu
          color="primary"
          size="medium"
          presentation="list"
          placement="none"
          icon={STUDIO_ICONS.plus}
          ariaLabel="Quick actions menu"
          onSelect={handleFabSelect}
        >
          <FabMenuItem value="email" label="Email Rudradeb" icon={STUDIO_ICONS.mail} />
          <FabMenuItem value="call" label="Call +91 9046283978" icon={STUDIO_ICONS.phone} />
          <FabMenuItem value="portfolio" label="Jump to Portfolio" icon={STUDIO_ICONS.portfolio} />
          <FabMenuItem value="contact" label="Jump to Contact" icon={STUDIO_ICONS.contact} />
        </FabMenu>
      </div>
    </div>
  );
}
