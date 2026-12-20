import { portfolioData } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';
import { isConfiguredUrl, isExternalHttpUrl } from '../utils/links';
import { socialIcons, uiIcons } from './icons';

export function renderContact(lang: Language): string {
  const t = getTranslations(lang);
  const { contact } = portfolioData;
  const isFormConfigured = isConfiguredUrl(contact.formEndpoint);

  const directLinks = contact.directContacts
    .map((item) => {
      const configured = !item.isPlaceholder && isConfiguredUrl(item.href);
      const label = t.contact.directLabels[item.id] ?? item.label;
      const inner = `
        <div class="direct-item-main">
          <span class="direct-item-icon">${socialIcons[item.id]}</span>
          <div style="min-width:0;">
            <div class="direct-item-label">${escapeHtml(label)}</div>
            <div class="direct-item-value">${escapeHtml(item.displayValue)}</div>
          </div>
        </div>
        ${
          configured
            ? `<span aria-hidden="true">${uiIcons.arrowUpRight}</span>`
            : `<span class="badge badge-warning">${escapeHtml(t.contact.setupBadge)}</span>`
        }
      `;

      if (configured) {
        const externalAttrs = isExternalHttpUrl(item.href)
          ? ' target="_blank" rel="noopener noreferrer"'
          : '';
        return `<a class="direct-item" href="${escapeHtml(item.href)}"${externalAttrs}>${inner}</a>`;
      }

      return `<button
        type="button"
        class="direct-item is-placeholder"
        style="width:100%;text-align:left;"
        data-placeholder-action="${escapeHtml(label)}"
        data-placeholder-note="${escapeHtml(t.social.placeholderNote(label))}"
      >${inner}</button>`;
    })
    .join('');

  const formStatusNotice = isFormConfigured
    ? `<div class="form-status" id="form-status" role="status" aria-live="polite"></div>`
    : `<div class="form-status form-status--info is-visible" id="form-status" role="status" aria-live="polite">
        ${uiIcons.info}
        <span>${t.contact.formUnconfiguredHtml}</span>
      </div>`;

  return `
    <section class="section" id="contact" aria-labelledby="contact-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-eyebrow">${escapeHtml(t.contact.eyebrow)}</span>
          <h2 class="section-title" id="contact-heading">${escapeHtml(t.contact.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.contact.subtitle)}</p>
        </div>

        <div class="contact-grid">
          <div class="card contact-panel reveal">
            <div>
              <h3 class="contact-panel-title">${escapeHtml(t.contact.directTitle)}</h3>
              <p class="section-subtitle" style="font-size:0.92rem;">
                ${escapeHtml(t.contact.directSubtitle)}
              </p>
            </div>

            <div class="direct-list">
              ${directLinks}
            </div>

            <p class="contact-note">
              ${escapeHtml(t.contact.preferEmailPrefix)}
              <a href="mailto:${escapeHtml(contact.email)}" style="color:var(--accent);font-family:var(--font-mono);font-size:0.78rem;">${escapeHtml(contact.email)}</a>
              ${escapeHtml(t.contact.preferEmailSuffix)}
            </p>
          </div>

          <div class="card contact-panel reveal reveal-delay-1">
            <div>
              <h3 class="contact-panel-title">${escapeHtml(t.contact.formTitle)}</h3>
              <p class="section-subtitle" style="font-size:0.92rem;">
                ${escapeHtml(t.contact.formSubtitle)}
              </p>
            </div>

            <form
              class="form-grid"
              id="contact-form"
              novalidate
              data-form-configured="${isFormConfigured ? 'true' : 'false'}"
              ${isFormConfigured ? `action="${escapeHtml(contact.formEndpoint)}" method="POST"` : ''}
            >
              <div class="field" data-field="name">
                <label class="field-label" for="contact-name">${escapeHtml(t.contact.nameLabel)}</label>
                <input
                  class="field-input"
                  type="text"
                  id="contact-name"
                  name="name"
                  autocomplete="name"
                  placeholder="${escapeHtml(t.contact.namePlaceholder)}"
                  required
                />
                <span class="field-error" id="error-name" aria-live="polite"></span>
              </div>

              <div class="field" data-field="email">
                <label class="field-label" for="contact-email">${escapeHtml(t.contact.emailLabel)}</label>
                <input
                  class="field-input"
                  type="email"
                  id="contact-email"
                  name="email"
                  autocomplete="email"
                  placeholder="${escapeHtml(t.contact.emailPlaceholder)}"
                  required
                />
                <span class="field-error" id="error-email" aria-live="polite"></span>
              </div>

              <div class="field" data-field="message">
                <label class="field-label" for="contact-message">${escapeHtml(t.contact.messageLabel)}</label>
                <textarea
                  class="field-textarea"
                  id="contact-message"
                  name="message"
                  placeholder="${escapeHtml(t.contact.messagePlaceholder)}"
                  required
                ></textarea>
                <span class="field-error" id="error-message" aria-live="polite"></span>
              </div>

              ${formStatusNotice}

              <button type="submit" class="btn btn-primary" id="contact-submit">
                ${uiIcons.send}
                <span>${escapeHtml(t.contact.sendButton)}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}
