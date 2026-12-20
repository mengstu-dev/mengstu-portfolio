import { portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { isConfiguredUrl } from '../utils/links';
import { uiIcons } from './icons';

export function renderAbout(lang: Language): string {
  const t = getTranslations(lang);
  const { personal, projects, skillCategories } = portfolioData;
  const totalSkills = skillCategories.reduce((sum, group) => sum + group.items.length, 0);
  const hasPhoto = isConfiguredUrl(personal.profileImage);

  const paragraphs = t.about.paragraphs
    .map((text) => `<p class="about-lead">${escapeHtml(text)}</p>`)
    .join('');

  const avatarHtml = hasPhoto
    ? `<img
        class="about-avatar-img"
        src="${escapeHtml(personal.profileImage)}"
        alt="${escapeHtml(t.hero.portraitAlt)}"
        loading="lazy"
        decoding="async"
        data-fallback-img
      />
      <span class="about-avatar-fallback" aria-hidden="true" hidden data-fallback-placeholder>${escapeHtml(personal.initials)}</span>`
    : `<span class="about-avatar-fallback" aria-hidden="true">${escapeHtml(personal.initials)}</span>`;

  return `
    <section class="section section--alt" id="about" aria-labelledby="about-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.about.eyebrow)}</span>
          <h2 class="section-title" id="about-heading">${escapeHtml(t.about.title)}</h2>
        </div>

        <div class="about-grid">
          <div class="card about-body reveal">
            <div class="about-profile">
              <div class="about-avatar">
                ${avatarHtml}
              </div>
              <div class="about-profile-meta">
                <h3 class="about-profile-name">${escapeHtml(t.hero.name)}</h3>
                <p class="about-profile-sub">${escapeHtml(t.about.university)} &middot; ${escapeHtml(t.about.location)}</p>
              </div>
            </div>
            ${paragraphs}
          </div>

          <div class="about-highlights">
            <div class="card card-interactive highlight-card reveal reveal-delay-1">
              <div class="highlight-icon">${uiIcons.graduationCap}</div>
              <div>
                <div class="highlight-label">${escapeHtml(t.about.educationLabel)}</div>
                <div class="highlight-value">${escapeHtml(t.about.educationStatus)}</div>
                <div class="highlight-sub">${escapeHtml(t.about.university)} &middot; ${escapeHtml(t.about.location)}</div>
              </div>
            </div>

            <div class="card card-interactive highlight-card reveal reveal-delay-2">
              <div class="highlight-icon">${uiIcons.target}</div>
              <div>
                <div class="highlight-label">${escapeHtml(t.about.careerGoalLabel)}</div>
                <div class="highlight-value">${escapeHtml(t.about.careerGoalValue)}</div>
              </div>
            </div>

            <div class="card card-interactive highlight-card reveal reveal-delay-3">
              <div class="highlight-icon">${uiIcons.layers}</div>
              <div>
                <div class="highlight-label">${escapeHtml(t.about.snapshotLabel)}</div>
                <div class="highlight-value">${escapeHtml(t.about.snapshotValue(projects.length, totalSkills))}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
