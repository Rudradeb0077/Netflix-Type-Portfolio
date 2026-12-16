/**
 * Crisp 24x24 inline SVG icon markup strings for `material/react` web components
 * (which accept HTML strings for icon, selectedIcon, leadingIcon, and trailingIcon).
 */

const svg = (paths: string, fill = 'none') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" style="fill:${fill}" fill="${fill}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const STUDIO_ICONS = {
  about: svg(
    '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>'
  ),
  aboutFilled: svg(
    '<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M5 20a7 7 0 0 1 14 0" fill="currentColor"/>'
  ),
  portfolio: svg(
    '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'
  ),
  portfolioFilled: svg(
    '<rect x="3" y="3" width="7" height="9" rx="1.5" fill="currentColor"/><rect x="14" y="3" width="7" height="5" rx="1.5" fill="currentColor"/><rect x="14" y="12" width="7" height="9" rx="1.5" fill="currentColor"/><rect x="3" y="16" width="7" height="5" rx="1.5" fill="currentColor"/>'
  ),
  resume: svg(
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>'
  ),
  resumeFilled: svg(
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="currentColor"/><path d="M14 2v6h6" stroke="var(--mtrl-sys-color-surface)"/><path d="M8 13h8" stroke="var(--mtrl-sys-color-surface)"/><path d="M8 17h5" stroke="var(--mtrl-sys-color-surface)"/>'
  ),
  contact: svg(
    '<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'
  ),
  contactFilled: svg(
    '<rect x="2" y="4" width="20" height="16" rx="2.5" fill="currentColor"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="var(--mtrl-sys-color-surface)"/>'
  ),
  sun: svg(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'
  ),
  moon: svg(
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'
  ),
  phone: svg(
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'
  ),
  mail: svg(
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'
  ),
  mapPin: svg(
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'
  ),
  palette: svg(
    '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>'
  ),
  film: svg(
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>'
  ),
  arrowDown: svg(
    '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'
  ),
  sparkles: svg(
    '<path d="M12 3v18"/><path d="M3 12h18"/><path d="m18.36 5.64-12.72 12.72"/><path d="m5.64 5.64 12.72 12.72"/>'
  ),
  plus: svg(
    '<path d="M12 5v14"/><path d="M5 12h14"/>'
  ),
  chevronLeft: svg(
    '<path d="m15 18-6-6 6-6"/>'
  ),
  chevronRight: svg(
    '<path d="m9 18 6-6-6-6"/>'
  ),
  close: svg(
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  ),
  copy: svg(
    '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'
  ),
  send: svg(
    '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
  ),
  briefcase: svg(
    '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'
  ),
  graduationCap: svg(
    '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'
  ),
  play: svg(
    '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>'
  ),
  pause: svg(
    '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'
  ),
  image: svg(
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'
  ),
  video: svg(
    '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>'
  ),
  layers: svg(
    '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'
  ),
  search: svg(
    '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
  ),
  menu: svg(
    '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'
  ),
  info: svg(
    '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  ),
};
