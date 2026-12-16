import 'material/styles/base-elements';
import 'material/styles/typography';
import './index.css';
import './styles/studio-theme.css';

import { createRoot } from 'react-dom/client';
import App from './App.tsx';

// Initialize Material 3 Expressive studio theme before React mounts
const THEME_STORAGE_KEY = 'studio-theme-mode';
const savedMode =
  typeof window !== 'undefined' ? window.localStorage.getItem(THEME_STORAGE_KEY) : null;
const initialMode = savedMode === 'light' || savedMode === 'dark' ? savedMode : 'dark';

document.documentElement.setAttribute('data-theme', 'studio');
document.documentElement.setAttribute('data-theme-mode', initialMode);
document.documentElement.classList.toggle('dark', initialMode === 'dark');

createRoot(document.getElementById('root')!).render(<App />);
