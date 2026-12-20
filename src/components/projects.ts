import { portfolioData, type ProjectItem } from '../data/portfolio';
import { getTranslations, type Translations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { isConfiguredUrl, isExternalHttpUrl } from '../utils/links';
import { skillIcons, socialIcons, uiIcons } from './icons';

function renderProjectCard(
  project: ProjectItem,
  index: number,
  t: Translations
): string {
  const copy = t.projects.items[project.id] ?? {
    title: project.title,
    description: project.description,
  };
  const categoryLabel = t.projects.categoryLabels[project.category] ?? project.category;

  const hasScreenshot = isConfiguredUrl(project.screenshot);
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLive = isConfiguredUrl(project.liveUrl);

  const isPortrait = project.screenshotFit === 'portrait';
  const mediaHtml = hasScreenshot
    ? isPortrait
      ? `<div class="project-mobile-stage">
          <img
            class="project-img project-img--mobile"
            src="${escapeHtml(project.screenshot)}"
            alt="${escapeHtml(t.projects.screenshotAlt(copy.title))}"
            loading="lazy"
            decoding="async"
            data-fallback-img
          />
          <div class="project-placeholder" role="img" aria-label="${escapeHtml(t.projects.screenshotAlt(copy.title))}" hidden data-fallback-placeholder>
            <span class="project-placeholder-icon">${uiIcons.image}</span>
            <span class="project-placeholder-title">${escapeHtml(t.projects.screenshotPending)}</span>
            <span class="project-placeholder-hint">public/images/projects/${escapeHtml(project.id)}.webp</span>
          </div>
        </div>`
      : `<img
          class="project-img project-img--landscape"
          src="${escapeHtml(project.screenshot)}"
          alt="${escapeHtml(t.projects.screenshotAlt(copy.title))}"
          loading="lazy"
          decoding="async"
          data-fallback-img
        />
        <div class="project-placeholder" role="img" aria-label="${escapeHtml(t.projects.screenshotAlt(copy.title))}" hidden data-fallback-placeholder>
          <span class="project-placeholder-icon">${uiIcons.image}</span>
          <span class="project-placeholder-title">${escapeHtml(t.projects.screenshotPending)}</span>
          <span class="project-placeholder-hint">public/images/projects/${escapeHtml(project.id)}.png</span>
        </div>`
    : `<div class="project-placeholder" role="img" aria-label="${escapeHtml(t.projects.screenshotAlt(copy.title))}">
        <span class="project-placeholder-icon">${uiIcons.image}</span>
        <span class="project-placeholder-title">${escapeHtml(t.projects.screenshotPlaceholder)}</span>
        <span class="project-placeholder-hint">public/images/projects/${escapeHtml(project.id)}.webp</span>
      </div>`;

  const techBadges = project.technologies
    .map(
      (techKey, idx) => `
        <span class="badge">
          ${skillIcons[techKey]}
          <span>${escapeHtml(project.technologyLabels[idx] ?? techKey)}</span>
        </span>
      `
    )
    .join('');

  // Render GitHub and Live Demo buttons only when real URLs are available
  const githubBtn = hasGithub
    ? `<a
        class="btn btn-secondary btn-sm"
        href="${escapeHtml(project.githubUrl)}"${isExternalHttpUrl(project.githubUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}
      >
        ${socialIcons.github}
        <span>${escapeHtml(t.projects.github)}</span>
      </a>`
    : '';

  const liveBtn = hasLive
    ? `<a
        class="btn btn-primary btn-sm"
        href="${escapeHtml(project.liveUrl)}"${isExternalHttpUrl(project.liveUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}
      >
        ${uiIcons.externalLink}
        <span>${escapeHtml(t.projects.liveDemo)}</span>
      </a>`
    : '';

  const showLiveBelowImage = Boolean(project.liveDemoBelowImage && liveBtn);
  const mediaActionHtml = showLiveBelowImage
    ? `<div class="project-media-action">
        ${liveBtn}
      </div>`
    : '';

  const footerLiveBtn = showLiveBelowImage ? '' : liveBtn;
  const actionsHtml =
    githubBtn || footerLiveBtn
      ? `<div class="project-actions">
          ${footerLiveBtn}
          ${githubBtn}
        </div>`
      : '';

  const delayClass = index % 3 > 0 ? ` reveal-delay-${index % 3}` : '';

  return `
    <article
      class="card card-interactive project-card reveal${delayClass}"
      data-project-card
      data-category="${escapeHtml(project.category)}"
    >
      <div class="project-media">
        ${mediaHtml}
        <span class="project-category-chip">${escapeHtml(categoryLabel)}</span>
      </div>

      ${mediaActionHtml}

      <div class="project-body">
        <h3 class="project-title">${escapeHtml(copy.title)}</h3>
        <p class="project-description">${escapeHtml(copy.description)}</p>

        <div class="project-tech" aria-label="${escapeHtml(t.projects.techAria)}">
          ${techBadges}
        </div>

        ${actionsHtml}
      </div>
    </article>
  `;
}

export function renderProjects(lang: Language): string {
  const t = getTranslations(lang);
  const { projects } = portfolioData;
  const categories = [
    { key: 'All', label: t.projects.filters.all },
    { key: 'Mobile Application', label: t.projects.filters.mobile },
    { key: 'Website', label: t.projects.filters.website },
  ] as const;

  const filterButtons = categories
    .map((category, index) => {
      const count =
        category.key === 'All'
          ? projects.length
          : projects.filter((p) => p.category === category.key).length;

      return `<button
        type="button"
        class="filter-btn${index === 0 ? ' is-active' : ''}"
        data-filter="${escapeHtml(category.key)}"
        aria-pressed="${index === 0 ? 'true' : 'false'}"
      >
        ${escapeHtml(category.label)} (${count})
      </button>`;
    })
    .join('');

  const cardsHtml = projects.map((project, index) => renderProjectCard(project, index, t)).join('');

  return `
    <section class="section section--alt" id="projects" aria-labelledby="projects-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.projects.eyebrow)}</span>
          <h2 class="section-title" id="projects-heading">${escapeHtml(t.projects.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.projects.subtitle)}</p>
        </div>

        <div class="project-filters reveal" role="group" aria-label="${escapeHtml(t.projects.filterGroupAria)}">
          ${filterButtons}
        </div>

        <div class="projects-grid" id="projects-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}
