import { useCallback, useEffect, useState } from 'react';
import { Snackbar } from 'material/react';
import { ContactSection } from './components/ContactSection';
import { HeroAboutSection } from './components/HeroAboutSection';
import { PageLoader } from './components/PageLoader';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { PortfolioSection, type PortfolioFilter } from './components/PortfolioSection';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioShell, type SectionId } from './components/StudioShell';
import { ToolsClientsSection } from './components/ToolsClientsSection';
import { PORTFOLIO_ITEMS, PROFILE, type PortfolioItem } from './data/portfolio';

const THEME_STORAGE_KEY = 'studio-theme-mode';

function readInitialThemeMode(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme-mode');
  if (attr === 'light' || attr === 'dark') return attr;
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === 'light' ? 'light' : 'dark';
}

export default function App() {
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(readInitialThemeMode);
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [loaderExiting, setLoaderExiting] = useState<boolean>(false);

  // Lightbox state
  const [lightboxItems, setLightboxItems] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  // Snackbar state
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; key: number }>({
    open: false,
    message: '',
    key: 0,
  });

  const notify = useCallback((message: string) => {
    setSnackbar((prev) => ({ open: true, message, key: prev.key + 1 }));
  }, []);

  // Persist & apply Light/Dark mode on documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'studio');
    document.documentElement.setAttribute('data-theme-mode', themeMode);
    document.documentElement.classList.toggle('dark', themeMode === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage write errors in restricted iframes
    }
  }, [themeMode]);

  const handleToggleTheme = useCallback(() => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(next === 'dark' ? 'Darkroom Mode enabled' : 'Editorial Light Mode enabled');
      return next;
    });
  }, [notify]);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (
      sectionId === 'about' ||
      sectionId === 'portfolio' ||
      sectionId === 'resume' ||
      sectionId === 'contact'
    ) {
      setActiveSection(sectionId);
    }
  }, []);

  // Track active section smoothly while scrolling
  useEffect(() => {
    const sectionIds: SectionId[] = ['about', 'portfolio', 'resume', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleQuickAction = useCallback(
    async (action: 'email' | 'call' | 'portfolio' | 'contact') => {
      if (action === 'portfolio' || action === 'contact') {
        handleNavigate(action);
        return;
      }
      if (action === 'email') {
        try {
          await navigator.clipboard?.writeText(PROFILE.email);
          notify(`Email copied (${PROFILE.email})`);
        } catch {
          notify(`Email: ${PROFILE.email}`);
        }
        window.location.href = `mailto:${PROFILE.email}`;
        return;
      }
      if (action === 'call') {
        try {
          await navigator.clipboard?.writeText(PROFILE.phone);
          notify(`Phone copied (${PROFILE.phone})`);
        } catch {
          notify(`Call: ${PROFILE.phone}`);
        }
        window.location.href = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;
      }
    },
    [handleNavigate, notify]
  );

  const handleOpenPortfolioItem = useCallback(
    (item: PortfolioItem, filteredList: PortfolioItem[]) => {
      const idx = filteredList.findIndex((candidate) => candidate.id === item.id);
      setLightboxItems(filteredList);
      setLightboxIndex(idx >= 0 ? idx : 0);
      setLightboxOpen(true);
    },
    []
  );

  const handleLoaderExitStart = useCallback(() => {
    setLoaderExiting(true);
  }, []);

  return (
    <>
      <PageLoader onExitStart={handleLoaderExitStart} />
      <StudioShell
        activeSection={activeSection}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onQuickAction={handleQuickAction}
      >
        <HeroAboutSection
          revealReady={loaderExiting}
          onNavigate={handleNavigate}
          onSelectPortfolioFilter={setPortfolioFilter}
          onOpenPortfolioItem={(item) => handleOpenPortfolioItem(item, PORTFOLIO_ITEMS)}
        />

        <ServicesSection />

        <ToolsClientsSection />

        <PortfolioSection
          filter={portfolioFilter}
          onFilterChange={setPortfolioFilter}
          onOpenItem={handleOpenPortfolioItem}
        />

        <ResumeSection />

        <ContactSection onNotify={notify} />

        <PortfolioLightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          open={lightboxOpen}
          themeMode={themeMode}
          onClose={() => setLightboxOpen(false)}
          onNavigateIndex={setLightboxIndex}
        />

        <Snackbar
          key={snackbar.key}
          open={snackbar.open}
          message={snackbar.message}
          dismissible
          duration="short"
          position="center"
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        />
      </StudioShell>
    </>
  );
}
