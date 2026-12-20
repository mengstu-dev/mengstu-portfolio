import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';

export function renderEducation(lang: Language): string {
  const t = getTranslations(lang);
  const focusBadges = t.education.focusAreas
    .map((area) => `<span class="badge">${escapeHtml(area)}</span>`)
    .join('');

  return `
    <section class="section" id="education" aria-labelledby="education-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.education.eyebrow)}</span>
          <h2 class="section-title" id="education-heading">${escapeHtml(t.education.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.education.subtitle)}</p>
        </div>

        <div class="education-timeline">
          <article class="card education-item reveal">
            <div class="education-head">
              <div>
                <h3 class="education-degree">${escapeHtml(t.education.degree)}</h3>
                <p class="education-institution">${escapeHtml(t.education.institution)} &middot; ${escapeHtml(t.education.location)}</p>
              </div>

              <div class="education-meta">
                <span class="badge badge-accent">${escapeHtml(t.education.status)}</span>
                <span class="badge">${escapeHtml(t.education.period)}</span>
              </div>
            </div>

            <p class="education-summary">${escapeHtml(t.education.summary)}</p>

            <div class="education-focus-list" aria-label="${escapeHtml(t.education.focusAria)}">
              ${focusBadges}
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
