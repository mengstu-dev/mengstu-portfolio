import { navItems } from '../data/portfolio';
import { getTranslations } from '../data/translations';
import { escapeHtml } from '../utils/dom';
import type { Language } from '../utils/i18n';

export function renderFooter(lang: Language): string {
  const t = getTranslations(lang);
  const year = new Date().getFullYear();

  const links = navItems
    .slice(0, 5)
    .map(
      (item) => `<a class="footer-link" href="${escapeHtml(item.href)}">${escapeHtml(t.header.nav[item.key])}</a>`
    )
    .join('');

  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <p class="footer-copy">
          ${escapeHtml(t.footer.copyright(year, t.hero.name))} ${escapeHtml(t.footer.builtWith)}
        </p>

        <nav class="footer-links" aria-label="${escapeHtml(t.footer.footerNavAria)}">
          ${links}
        </nav>
      </div>
    </footer>
  `;
}
