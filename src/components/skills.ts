import { portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { skillIcons, uiIcons } from './icons';

const categoryIconMap: Record<string, string> = {
  mobile: uiIcons.smartphone,
  backend: uiIcons.database,
  web: uiIcons.globe,
};

export function renderSkills(lang: Language): string {
  const t = getTranslations(lang);

  const cards = portfolioData.skillCategories
    .map((category, index) => {
      const catCopy = t.skills.categories[category.id] ?? {
        title: category.title,
        subtitle: category.subtitle,
      };

      const itemsHtml = category.items
        .map(
          (item) => `
            <li class="skill-item">
              <span class="skill-icon">${skillIcons[item.icon]}</span>
              <span class="skill-name">${escapeHtml(item.name)}</span>
            </li>
          `
        )
        .join('');

      const delayClass = index > 0 ? ` reveal-delay-${Math.min(index, 3)}` : '';

      return `
        <article class="card card-interactive skill-group reveal${delayClass}">
          <div class="skill-group-header">
            <div>
              <h3 class="skill-group-title">${escapeHtml(catCopy.title)}</h3>
              <p class="skill-group-sub">${escapeHtml(catCopy.subtitle)}</p>
            </div>
            <span class="highlight-icon" aria-hidden="true">${categoryIconMap[category.id] ?? uiIcons.code}</span>
          </div>

          <ul class="skill-list" aria-label="${escapeHtml(t.skills.skillsAria(catCopy.title))}">
            ${itemsHtml}
          </ul>
        </article>
      `;
    })
    .join('');

  return `
    <section class="section" id="skills" aria-labelledby="skills-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.skills.eyebrow)}</span>
          <h2 class="section-title" id="skills-heading">${escapeHtml(t.skills.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.skills.subtitle)}</p>
        </div>

        <div class="skills-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
