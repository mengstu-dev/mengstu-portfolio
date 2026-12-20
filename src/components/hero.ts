import { portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { isConfiguredUrl, isExternalHttpUrl } from '../utils/links';
import { socialIcons, uiIcons } from './icons';

export function renderHero(lang: Language): string {
  const t = getTranslations(lang);
  const { personal, cv, socialLinks } = portfolioData;
  const hasPhoto = isConfiguredUrl(personal.profileImage);
  const hasCv = isConfiguredUrl(cv.filePath);

  const cvButton = hasCv
    ? `<a
        class="btn btn-primary"
        href="${escapeHtml(cv.filePath)}"
        download="${escapeHtml(cv.downloadName)}"
      >
        ${uiIcons.download}
        <span>${escapeHtml(t.hero.downloadCv)}</span>
      </a>`
    : `<button
        type="button"
        class="btn btn-primary"
        data-placeholder-action="${escapeHtml(t.hero.cvPlaceholderAction)}"
        data-placeholder-note="${escapeHtml(t.hero.cvPlaceholderNote)}"
      >
        ${uiIcons.download}
        <span>${escapeHtml(t.hero.downloadCv)}</span>
      </button>`;

  const socialButtons = socialLinks
    .map((link) => {
      const configured = isConfiguredUrl(link.url);
      if (configured) {
        const externalAttrs = isExternalHttpUrl(link.url)
          ? ' target="_blank" rel="noopener noreferrer"'
          : '';
        return `<a
          class="hero-social-btn"
          href="${escapeHtml(link.url)}"
          aria-label="${escapeHtml(link.name)}"
          title="${escapeHtml(link.name)}"${externalAttrs}
        >${socialIcons[link.id]}</a>`;
      }

      return `<button
        type="button"
        class="hero-social-btn is-placeholder"
        aria-label="${escapeHtml(link.name)} ${escapeHtml(t.hero.placeholderSuffix)}"
        title="${escapeHtml(t.hero.placeholderTitle(link.name))}"
        data-placeholder-action="${escapeHtml(t.social.placeholderAction(link.name))}"
        data-placeholder-note="${escapeHtml(t.social.placeholderNote(link.name))}"
      >${socialIcons[link.id]}</button>`;
    })
    .join('');

  const portraitContent = hasPhoto
    ? `<img
        class="portrait-img"
        src="${escapeHtml(personal.profileImage)}"
        alt="${escapeHtml(t.hero.portraitAlt)}"
        loading="eager"
        decoding="async"
        data-fallback-img
      />
      <div class="portrait-placeholder" role="img" aria-label="${escapeHtml(t.hero.portraitPlaceholderAria)}" hidden data-fallback-placeholder>
        <div class="portrait-monogram" aria-hidden="true">${escapeHtml(personal.initials)}</div>
        <div class="portrait-placeholder-title">${escapeHtml(t.hero.name)}</div>
        <div class="portrait-placeholder-note">${escapeHtml(t.hero.portraitPlaceholderNote)}</div>
      </div>`
    : `<div class="portrait-placeholder" role="img" aria-label="${escapeHtml(t.hero.portraitPlaceholderAria)}">
        <div class="portrait-monogram" aria-hidden="true">${escapeHtml(personal.initials)}</div>
        <div class="portrait-placeholder-title">${escapeHtml(t.hero.name)}</div>
        <div class="portrait-placeholder-note">${escapeHtml(t.hero.portraitPlaceholderNote)}</div>
      </div>`;

  return `
    <section class="hero" id="home" aria-labelledby="hero-heading">
      <div class="container hero-grid">
        <div class="hero-copy reveal is-visible">
          <span class="status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(t.hero.educationStatus)}</span>
          </span>

          <p class="hero-greeting">${escapeHtml(t.hero.greeting)}</p>

          <h1 class="hero-title" id="hero-heading">${escapeHtml(t.hero.headline)}</h1>

          <p class="hero-role">${escapeHtml(t.hero.title)}</p>

          <p class="hero-summary">${escapeHtml(t.hero.summary)}</p>

          <div class="hero-actions">
            ${cvButton}
            <a class="btn btn-secondary" href="#projects">
              <span>${escapeHtml(t.hero.viewProjects)}</span>
              ${uiIcons.arrowRight}
            </a>
          </div>

          <div class="hero-socials" aria-label="${escapeHtml(t.hero.socialAria)}">
            ${socialButtons}
          </div>
        </div>

        <div class="hero-visual reveal is-visible reveal-delay-2">
          <div class="portrait-frame">
            <div class="portrait-inner">
              ${portraitContent}
            </div>
            <div class="portrait-floating-chip">
              ${uiIcons.code}
              <span>${escapeHtml(t.hero.floatingChip)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
