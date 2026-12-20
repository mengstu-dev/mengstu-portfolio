import { portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { isConfiguredUrl, isExternalHttpUrl } from '../utils/links';
import { socialIcons, uiIcons } from './icons';

export function renderSocial(lang: Language): string {
  const t = getTranslations(lang);

  const cards = portfolioData.socialLinks
    .map((link, index) => {
      const configured = isConfiguredUrl(link.url);
      const delayClass = index % 3 > 0 ? ` reveal-delay-${index % 3}` : '';
      const desc = t.social.descriptions[link.id] ?? link.description;

      const inner = `
        <div class="social-card-top">
          <span class="social-icon-box">${socialIcons[link.id]}</span>
          ${
            configured
              ? `<span aria-hidden="true">${uiIcons.arrowUpRight}</span>`
              : `<span class="badge badge-warning">${escapeHtml(t.social.placeholderBadge)}</span>`
          }
        </div>
        <div>
          <h3 class="social-card-name">${escapeHtml(link.name)}</h3>
          <p class="social-card-desc">${escapeHtml(desc)}</p>
        </div>
        <div class="social-card-handle">${escapeHtml(configured ? (link.handle ?? link.url) : link.placeholderHandle)}</div>
      `;

      if (configured) {
        const externalAttrs = isExternalHttpUrl(link.url)
          ? ' target="_blank" rel="noopener noreferrer"'
          : '';
        return `<a
          class="card card-interactive social-card reveal${delayClass}"
          href="${escapeHtml(link.url)}"${externalAttrs}
        >${inner}</a>`;
      }

      return `<button
        type="button"
        class="card card-interactive social-card is-placeholder reveal${delayClass}"
        style="text-align:left;width:100%;"
        data-placeholder-action="${escapeHtml(t.social.placeholderAction(link.name))}"
        data-placeholder-note="${escapeHtml(t.social.placeholderNote(link.name))}"
      >${inner}</button>`;
    })
    .join('');

  return `
    <section class="section section--alt" id="social" aria-labelledby="social-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.social.eyebrow)}</span>
          <h2 class="section-title" id="social-heading">${escapeHtml(t.social.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.social.subtitle)}</p>
        </div>

        <div class="social-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
