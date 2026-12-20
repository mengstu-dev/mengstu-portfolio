import { navItems, portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { uiIcons } from './icons';

export function renderHeader(lang: Language): string {
  const t = getTranslations(lang);
  const { initials } = portfolioData.personal;

  const desktopLinks = navItems
    .map(
      (item, index) =>
        `<a class="nav-link${index === 0 ? ' is-active' : ''}" href="${escapeHtml(item.href)}" data-nav-link>${escapeHtml(t.header.nav[item.key])}</a>`
    )
    .join('');

  const mobileLinks = navItems
    .map(
      (item, index) =>
        `<a class="mobile-nav-link${index === 0 ? ' is-active' : ''}" href="${escapeHtml(item.href)}" data-mobile-nav-link>
          <span>${escapeHtml(t.header.nav[item.key])}</span>
          <span aria-hidden="true">${uiIcons.arrowRight}</span>
        </a>`
    )
    .join('');

  return `
    <header class="site-header" id="site-header">
      <div class="container nav-bar">
        <a class="brand" href="#home" aria-label="${escapeHtml(t.header.brandAria)}">
          <span class="brand-mark" aria-hidden="true">${escapeHtml(initials)}</span>
          <span>${escapeHtml(t.hero.name)}</span>
        </a>

        <nav class="nav-links" aria-label="${escapeHtml(t.header.primaryNavAria)}">
          ${desktopLinks}
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="lang-toggle"
            id="lang-toggle"
            aria-label="${escapeHtml(t.header.langToggleAria)}"
            title="${escapeHtml(t.header.langToggleTitle)}"
          >
            ${uiIcons.globe}
            <span>${escapeHtml(t.header.langToggleLabel)}</span>
          </button>

          <button
            type="button"
            class="icon-btn"
            id="theme-toggle"
            aria-label="${escapeHtml(t.header.themeToLight)}"
            title="${escapeHtml(t.header.themeToLight)}"
          >
            <span id="theme-toggle-icon">${uiIcons.sun}</span>
          </button>

          <button
            type="button"
            class="icon-btn menu-toggle"
            id="menu-toggle"
            aria-label="${escapeHtml(t.header.openMenu)}"
            aria-expanded="false"
            aria-controls="mobile-nav"
          >
            <span id="menu-toggle-icon">${uiIcons.menu}</span>
          </button>
        </div>
      </div>
    </header>

    <nav class="mobile-nav" id="mobile-nav" aria-label="${escapeHtml(t.header.mobileNavAria)}" aria-hidden="true">
      <div class="container mobile-nav-links">
        ${mobileLinks}
      </div>
    </nav>
  `;
}
