export type Language = 'en' | 'am';

const STORAGE_KEY = 'mb-portfolio-lang';

export function getCurrentLanguage(): Language {
  const attr = document.documentElement.getAttribute('lang');
  return attr === 'am' ? 'am' : 'en';
}

export function applyLanguage(lang: Language): void {
  document.documentElement.setAttribute('lang', lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors (private browsing, restricted storage)
  }
}

export function toggleLanguage(): Language {
  const next: Language = getCurrentLanguage() === 'en' ? 'am' : 'en';
  applyLanguage(next);
  return next;
}
