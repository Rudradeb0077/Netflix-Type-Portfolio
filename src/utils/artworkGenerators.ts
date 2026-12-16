/**
 * Same-origin SVG editorial & motion-frame generators for secondary portfolio slots,
 * creative tool carousel cards, and client logo slots.
 * Using data:image/svg+xml guarantees zero external CORS failures and enables
 * real dominant-color extraction via `sourceColorFromImage` in the lightbox.
 */

const encodeSvg = (markup: string): string =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup.replace(/\s+/g, ' ').trim())}`;

interface ArtworkSpec {
  width: number;
  height: number;
  bg1: string;
  bg2: string;
  accent: string;
  secondary: string;
  title: string;
  subtitle: string;
  code: string;
  motif: 'grid' | 'waves' | 'rings' | 'frames' | 'blocks' | 'prism';
}

export function createEditorialArtwork(spec: ArtworkSpec): string {
  const { width, height, bg1, bg2, accent, secondary, title, subtitle, code, motif } = spec;
  const cx = width * 0.52;
  const cy = height * 0.44;

  let geometry = '';
  if (motif === 'grid') {
    geometry = `
      <rect x="${width * 0.1}" y="${height * 0.14}" width="${width * 0.38}" height="${height * 0.42}" rx="20" fill="${accent}" opacity="0.92"/>
      <circle cx="${width * 0.7}" cy="${height * 0.34}" r="${Math.min(width, height) * 0.22}" fill="${secondary}" opacity="0.86"/>
      <rect x="${width * 0.5}" y="${height * 0.56}" width="${width * 0.4}" height="${height * 0.14}" rx="12" fill="#ffffff" opacity="0.14"/>
      <path d="M ${width * 0.1} ${height * 0.64} H ${width * 0.9}" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.5"/>
    `;
  } else if (motif === 'waves') {
    geometry = `
      <path d="M 0 ${height * 0.58} Q ${width * 0.28} ${height * 0.32}, ${width * 0.55} ${height * 0.52} T ${width} ${height * 0.42} L ${width} ${height} L 0 ${height} Z" fill="${accent}" opacity="0.34"/>
      <path d="M 0 ${height * 0.68} Q ${width * 0.36} ${height * 0.42}, ${width * 0.68} ${height * 0.64} T ${width} ${height * 0.52} L ${width} ${height} L 0 ${height} Z" fill="${secondary}" opacity="0.46"/>
      <circle cx="${width * 0.72}" cy="${height * 0.28}" r="${Math.min(width, height) * 0.16}" fill="${accent}" opacity="0.9"/>
      <circle cx="${width * 0.72}" cy="${height * 0.28}" r="${Math.min(width, height) * 0.24}" fill="none" stroke="${secondary}" stroke-width="2" stroke-opacity="0.5"/>
    `;
  } else if (motif === 'rings') {
    const r = Math.min(width, height) * 0.28;
    geometry = `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${accent}" stroke-width="${r * 0.28}" opacity="0.85"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.52}" fill="${secondary}" opacity="0.88"/>
      <rect x="${width * 0.1}" y="${height * 0.1}" width="${width * 0.24}" height="8" rx="4" fill="${accent}"/>
      <rect x="${width * 0.1}" y="${height * 0.15}" width="${width * 0.14}" height="8" rx="4" fill="#ffffff" opacity="0.4"/>
    `;
  } else if (motif === 'frames') {
    geometry = `
      <rect x="${width * 0.1}" y="${height * 0.16}" width="${width * 0.8}" height="${height * 0.46}" rx="20" fill="${bg2}" stroke="${accent}" stroke-width="2.5" stroke-opacity="0.7"/>
      <rect x="${width * 0.15}" y="${height * 0.22}" width="${width * 0.34}" height="${height * 0.34}" rx="12" fill="${accent}" opacity="0.88"/>
      <rect x="${width * 0.54}" y="${height * 0.22}" width="${width * 0.31}" height="${height * 0.15}" rx="10" fill="${secondary}" opacity="0.85"/>
      <rect x="${width * 0.54}" y="${height * 0.41}" width="${width * 0.22}" height="${height * 0.15}" rx="10" fill="#ffffff" opacity="0.16"/>
      <circle cx="${width * 0.82}" cy="${height * 0.485}" r="18" fill="${accent}"/>
    `;
  } else if (motif === 'blocks') {
    geometry = `
      <rect x="${width * 0.12}" y="${height * 0.16}" width="${width * 0.26}" height="${height * 0.46}" rx="16" fill="${accent}" opacity="0.9"/>
      <rect x="${width * 0.41}" y="${height * 0.24}" width="${width * 0.22}" height="${height * 0.38}" rx="16" fill="${secondary}" opacity="0.85"/>
      <rect x="${width * 0.66}" y="${height * 0.14}" width="${width * 0.22}" height="${height * 0.48}" rx="16" fill="#ffffff" opacity="0.14"/>
      <circle cx="${width * 0.77}" cy="${height * 0.28}" r="26" fill="${accent}"/>
    `;
  } else {
    geometry = `
      <polygon points="${width * 0.5},${height * 0.13} ${width * 0.84},${height * 0.6} ${width * 0.16},${height * 0.6}" fill="${accent}" opacity="0.85"/>
      <polygon points="${width * 0.5},${height * 0.24} ${width * 0.73},${height * 0.58} ${width * 0.27},${height * 0.58}" fill="${secondary}" opacity="0.75"/>
      <circle cx="${width * 0.5}" cy="${height * 0.44}" r="${Math.min(width, height) * 0.1}" fill="${bg1}"/>
    `;
  }

  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="glow" cx="78%" cy="18%" r="65%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${bg1}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bg)"/>
      <rect width="${width}" height="${height}" fill="url(#glow)"/>
      ${geometry}
      <line x1="${width * 0.08}" y1="${height * 0.75}" x2="${width * 0.92}" y2="${height * 0.75}" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5"/>
      <text x="${width * 0.08}" y="${height * 0.84}" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="${Math.round(width * 0.052)}" font-weight="700" letter-spacing="-0.02em">${title}</text>
      <text x="${width * 0.08}" y="${height * 0.91}" fill="#ffffff" fill-opacity="0.68" font-family="ui-monospace, monospace" font-size="${Math.round(width * 0.024)}" letter-spacing="0.06em">${subtitle}</text>
      <text x="${width * 0.92}" y="${height * 0.91}" text-anchor="end" fill="${accent}" font-family="ui-monospace, monospace" font-size="${Math.round(width * 0.024)}" font-weight="600">${code}</text>
    </svg>
  `);
}

export function createToolSlideArtwork(params: {
  monogram: string;
  name: string;
  role: string;
  accent: string;
  bg1: string;
  bg2: string;
}): string {
  const { monogram, name, role, accent, bg1, bg2 } = params;
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="560" height="420" viewBox="0 0 560 420">
      <defs>
        <linearGradient id="tbg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="tglow" cx="85%" cy="15%" r="70%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${bg1}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="560" height="420" fill="url(#tbg)"/>
      <rect width="560" height="420" fill="url(#tglow)"/>
      <rect x="34" y="34" width="88" height="88" rx="22" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.5"/>
      <text x="78" y="92" text-anchor="middle" fill="${accent}" font-family="system-ui, sans-serif" font-size="38" font-weight="700" letter-spacing="-0.03em">${monogram}</text>
      <circle cx="468" cy="86" r="56" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
      <circle cx="468" cy="86" r="32" fill="${accent}" fill-opacity="0.12"/>
      <rect x="34" y="160" width="492" height="1" fill="#ffffff" fill-opacity="0.12"/>
      <text x="34" y="218" fill="#ffffff" fill-opacity="0.62" font-family="ui-monospace, monospace" font-size="16" letter-spacing="0.08em">${role.toUpperCase()}</text>
      <text x="34" y="258" fill="#ffffff" font-family="system-ui, sans-serif" font-size="30" font-weight="700">${name}</text>
    </svg>
  `);
}

export function createClientLogoArtwork(params: {
  index: string;
  name: string;
  category: string;
  monogram: string;
}): string {
  const { index, name, category, monogram } = params;
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="440" height="240" viewBox="0 0 440 240">
      <rect width="440" height="240" fill="#000000"/>
      <rect x="14" y="14" width="412" height="212" rx="20" fill="none" stroke="#564d4d" stroke-opacity="0.45" stroke-width="1.5"/>
      <circle cx="72" cy="96" r="32" fill="#831010" fill-opacity="0.35" stroke="#e50914" stroke-opacity="0.7" stroke-width="1.5"/>
      <text x="72" y="105" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">${monogram}</text>
      <text x="124" y="92" fill="#ffffff" font-family="system-ui, sans-serif" font-size="26" font-weight="700" letter-spacing="-0.02em">${name}</text>
      <text x="124" y="120" fill="#c7bebe" font-family="ui-monospace, monospace" font-size="14" letter-spacing="0.06em">${category.toUpperCase()}</text>
      <text x="396" y="48" text-anchor="end" fill="#e50914" font-family="ui-monospace, monospace" font-size="13">${index}</text>
    </svg>
  `);
}
