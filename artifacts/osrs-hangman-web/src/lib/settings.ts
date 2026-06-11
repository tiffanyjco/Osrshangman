const KEY = 'osrs_settings';

export interface AppSettings {
  volume: number; // 0–1
  theme: 'dark' | 'light';
}

const DEFAULTS: AppSettings = { volume: 0.5, theme: 'dark' };

export function loadSettings(): AppSettings {
  try {
    const s = localStorage.getItem(KEY);
    if (s) return { ...DEFAULTS, ...JSON.parse(s) } as AppSettings;
  } catch {}
  return { ...DEFAULTS };
}

export function saveSettings(s: AppSettings) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function applyTheme(theme: 'dark' | 'light') {
  document.documentElement.classList.toggle('osrs-light', theme === 'light');
}
