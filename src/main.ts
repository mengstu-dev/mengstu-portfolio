import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';

import { renderHeader } from './components/header';
import { renderHero } from './components/hero';
import { renderAbout } from './components/about';
import { renderSkills } from './components/skills';
import { renderProjects } from './components/projects';
import { renderEducation } from './components/education';
import { renderSocial } from './components/social';
import { renderContact } from './components/contact';
import { renderFooter } from './components/footer';
import { uiIcons } from './components/icons';
import { showToast } from './components/toast';
import { portfolioData } from './data/portfolio';
import { getTranslations } from './data/translations';
import { escapeHtml, qs, qsa } from './utils/dom';
import { getCurrentLanguage, toggleLanguage, type Language } from './utils/i18n';
import { isConfiguredUrl } from './utils/links';
import { getCurrentTheme, toggleTheme, type ThemeMode } from './utils/theme';

let activeProjectFilter = 'All';
let scrollObserver: IntersectionObserver | null = null;
let revealObserver: IntersectionObserver | null = null;

function syncDocumentMeta(lang: Language): void {
  const t = getTranslations(lang);
  document.title = t.meta.pageTitle;

  const metaDesc = qs<HTMLMetaElement>('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t.meta.metaDescription);
  }

  const skipLink = qs<HTMLAnchorElement>('.skip-link');
  if (skipLink) {
    skipLink.textContent = t.meta.skipLink;
  }
}

function mountApp(lang: Language, preserveVisibility = false): void {
  const root = qs<HTMLElement>('#app');
  if (!root) {
    throw new Error('Could not find #app root element in index.html.');
  }

  root.innerHTML = `
    ${renderHeader(lang)}
    <main id="main-content" tabindex="-1">
      ${renderHero(lang)}
      ${renderAbout(lang)}
      ${renderSkills(lang)}
      ${renderProjects(lang)}
      ${renderEducation(lang)}
      ${renderSocial(lang)}
      ${renderContact(lang)}
    </main>
    ${renderFooter(lang)}
  `;

  if (preserveVisibility) {
    qsa<HTMLElement>('.reveal').forEach((el) => el.classList.add('is-visible'));
  }
}

function updateThemeToggleUI(theme: ThemeMode, lang: Language): void {
  const btn = qs<HTMLButtonElement>('#theme-toggle');
  const icon = qs<HTMLElement>('#theme-toggle-icon');
  if (!btn || !icon) return;

  const t = getTranslations(lang);
  const nextLabel = theme === 'dark' ? t.header.themeToLight : t.header.themeToDark;
  btn.setAttribute('aria-label', nextLabel);
  btn.setAttribute('title', nextLabel);
  icon.innerHTML = theme === 'dark' ? uiIcons.sun : uiIcons.moon;
}

function initThemeToggle(lang: Language): void {
  updateThemeToggleUI(getCurrentTheme(), lang);

  const btn = qs<HTMLButtonElement>('#theme-toggle');
  btn?.addEventListener('click', () => {
    const next = toggleTheme();
    updateThemeToggleUI(next, getCurrentLanguage());
  });
}

function initLanguageToggle(): void {
  const btn = qs<HTMLButtonElement>('#lang-toggle');
  btn?.addEventListener('click', () => {
    const scrollY = window.scrollY;
    const draftName = qs<HTMLInputElement>('#contact-name')?.value ?? '';
    const draftEmail = qs<HTMLInputElement>('#contact-email')?.value ?? '';
    const draftMessage = qs<HTMLTextAreaElement>('#contact-message')?.value ?? '';

    const nextLang = toggleLanguage();
    renderPage(nextLang, { preserveVisibility: true });

    const nameEl = qs<HTMLInputElement>('#contact-name');
    const emailEl = qs<HTMLInputElement>('#contact-email');
    const messageEl = qs<HTMLTextAreaElement>('#contact-message');
    if (nameEl) nameEl.value = draftName;
    if (emailEl) emailEl.value = draftEmail;
    if (messageEl) messageEl.value = draftMessage;

    window.scrollTo({ top: scrollY, behavior: 'auto' });
    qs<HTMLButtonElement>('#lang-toggle')?.focus({ preventScroll: true });
  });
}

function initHeaderAndMobileNav(lang: Language): void {
  const t = getTranslations(lang);
  const header = qs<HTMLElement>('#site-header');
  const menuToggle = qs<HTMLButtonElement>('#menu-toggle');
  const menuIcon = qs<HTMLElement>('#menu-toggle-icon');
  const mobileNav = qs<HTMLElement>('#mobile-nav');
  const mobileLinks = qsa<HTMLAnchorElement>('[data-mobile-nav-link]');

  header?.classList.toggle('is-scrolled', window.scrollY > 16);

  const setMenuOpen = (open: boolean): void => {
    if (!menuToggle || !mobileNav || !menuIcon) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? t.header.closeMenu : t.header.openMenu);
    menuIcon.innerHTML = open ? uiIcons.close : uiIcons.menu;
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileNav?.classList.contains('is-open') ?? false;
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

function initGlobalListeners(): void {
  window.addEventListener(
    'scroll',
    () => {
      qs<HTMLElement>('#site-header')?.classList.toggle('is-scrolled', window.scrollY > 16);
    },
    { passive: true }
  );

  document.addEventListener('keydown', (event) => {
    const mobileNav = qs<HTMLElement>('#mobile-nav');
    const menuToggle = qs<HTMLButtonElement>('#menu-toggle');
    const menuIcon = qs<HTMLElement>('#menu-toggle-icon');
    if (event.key === 'Escape' && mobileNav?.classList.contains('is-open')) {
      const t = getTranslations(getCurrentLanguage());
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', t.header.openMenu);
      if (menuIcon) menuIcon.innerHTML = uiIcons.menu;
      menuToggle?.focus();
    }
  });

  window.addEventListener('resize', () => {
    const mobileNav = qs<HTMLElement>('#mobile-nav');
    const menuToggle = qs<HTMLButtonElement>('#menu-toggle');
    const menuIcon = qs<HTMLElement>('#menu-toggle-icon');
    if (window.innerWidth > 1024 && mobileNav?.classList.contains('is-open')) {
      const t = getTranslations(getCurrentLanguage());
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', t.header.openMenu);
      if (menuIcon) menuIcon.innerHTML = uiIcons.menu;
    }
  });

  document.addEventListener('click', (event) => {
    const mobileNav = qs<HTMLElement>('#mobile-nav');
    if (!mobileNav?.classList.contains('is-open')) return;
    const header = qs<HTMLElement>('#site-header');
    const target = event.target instanceof Node ? event.target : null;
    if (target && !mobileNav.contains(target) && !header?.contains(target)) {
      const t = getTranslations(getCurrentLanguage());
      const menuToggle = qs<HTMLButtonElement>('#menu-toggle');
      const menuIcon = qs<HTMLElement>('#menu-toggle-icon');
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', t.header.openMenu);
      if (menuIcon) menuIcon.innerHTML = uiIcons.menu;
    }
  });

  document.addEventListener('click', (event) => {
    const target =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-placeholder-action]')
        : null;
    if (!target) return;

    const t = getTranslations(getCurrentLanguage());
    const action = target.dataset.placeholderAction ?? 'Link';
    const note = target.dataset.placeholderNote ?? '';
    showToast(t.contact.placeholderToastPrefix(action, note), 'warning', 5200);
  });
}

function initScrollSpy(): void {
  scrollObserver?.disconnect();
  const sections = qsa<HTMLElement>('main section[id]');
  const desktopLinks = qsa<HTMLAnchorElement>('[data-nav-link]');
  const mobileLinks = qsa<HTMLAnchorElement>('[data-mobile-nav-link]');

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setActiveLink = (sectionId: string): void => {
    const targetHref = `#${sectionId}`;
    [...desktopLinks, ...mobileLinks].forEach((link) => {
      const isMatch = link.getAttribute('href') === targetHref;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  scrollObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]?.target.id) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      rootMargin: '-28% 0px -56% 0px',
      threshold: [0.1, 0.25, 0.5],
    }
  );

  sections.forEach((section) => scrollObserver?.observe(section));
}

function initScrollReveal(): void {
  revealObserver?.disconnect();
  const elements = qsa<HTMLElement>('.reveal:not(.is-visible)');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => revealObserver?.observe(el));
}

function applyProjectFilter(selected: string): void {
  activeProjectFilter = selected;
  const filterButtons = qsa<HTMLButtonElement>('[data-filter]');
  const projectCards = qsa<HTMLElement>('[data-project-card]');

  filterButtons.forEach((btn) => {
    const active = (btn.dataset.filter ?? 'All') === selected;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  projectCards.forEach((card) => {
    const matches = selected === 'All' || card.dataset.category === selected;
    card.hidden = !matches;
    if (matches) {
      card.classList.add('is-visible');
    }
  });
}

function initProjectFilters(): void {
  const filterButtons = qsa<HTMLButtonElement>('[data-filter]');
  if (!filterButtons.length) return;

  applyProjectFilter(activeProjectFilter);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyProjectFilter(button.dataset.filter ?? 'All');
    });
  });
}

function initContactForm(lang: Language): void {
  const t = getTranslations(lang);
  const form = qs<HTMLFormElement>('#contact-form');
  const statusEl = qs<HTMLElement>('#form-status');
  const submitBtn = qs<HTMLButtonElement>('#contact-submit');
  if (!form || !statusEl || !submitBtn) return;

  const nameInput = qs<HTMLInputElement>('#contact-name', form);
  const emailInput = qs<HTMLInputElement>('#contact-email', form);
  const messageInput = qs<HTMLTextAreaElement>('#contact-message', form);
  if (!nameInput || !emailInput || !messageInput) return;

  const setFieldError = (fieldName: string, message: string): void => {
    const field = qs<HTMLElement>(`[data-field="${fieldName}"]`, form);
    const errorEl = qs<HTMLElement>(`#error-${fieldName}`, form);
    field?.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  const setStatus = (tone: 'info' | 'success' | 'error', html: string): void => {
    statusEl.className = `form-status form-status--${tone} is-visible`;
    const icon =
      tone === 'success'
        ? uiIcons.checkCircle
        : tone === 'error'
          ? uiIcons.alertCircle
          : uiIcons.info;
    statusEl.innerHTML = `${icon}<span>${html}</span>`;
  };

  const validate = (): boolean => {
    let valid = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
      setFieldError('name', t.contact.validationName);
      valid = false;
    } else {
      setFieldError('name', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', t.contact.validationEmail);
      valid = false;
    } else {
      setFieldError('email', '');
    }

    if (message.length < 10) {
      setFieldError('message', t.contact.validationMessage);
      valid = false;
    } else {
      setFieldError('message', '');
    }

    return valid;
  };

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      setFieldError(input.name, '');
    });
  });

  let isSubmitting = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const currentT = getTranslations(getCurrentLanguage());

    if (!validate()) {
      showToast(currentT.contact.validationToast, 'error', 3600);
      return;
    }

    const endpoint = portfolioData.contact.formEndpoint.trim();
    if (!isConfiguredUrl(endpoint)) {
      setStatus('info', currentT.contact.formNotSentHtml);
      showToast(currentT.contact.formNotSentToast, 'warning', 5200);
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    form.setAttribute('aria-busy', 'true');
    submitBtn.innerHTML = `<span>${escapeHtml(currentT.contact.sendingButton)}</span>`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          message: messageInput.value.trim(),
        }),
      });

      const rawText = await response.text();
      let payload: {
        ok?: boolean;
        error?: string;
        errors?: Array<{ message?: string }>;
      } | null = null;
      if (rawText) {
        try {
          payload = JSON.parse(rawText) as {
            ok?: boolean;
            error?: string;
            errors?: Array<{ message?: string }>;
          };
        } catch {
          payload = null;
        }
      }

      const activeT = getTranslations(getCurrentLanguage());

      if (response.ok && payload?.ok !== false) {
        form.reset();
        setStatus('success', activeT.contact.sendSuccessHtml);
        showToast(activeT.contact.sendSuccessToast, 'success');
      } else {
        let errorMessage = activeT.contact.sendFailedGeneric;
        if (payload?.errors?.length) {
          const joined = payload.errors
            .map((err) => err.message)
            .filter((msg): msg is string => Boolean(msg))
            .join(' ');
          if (joined) errorMessage = escapeHtml(joined);
        } else if (payload?.error) {
          errorMessage = escapeHtml(payload.error);
        }
        setStatus(
          'error',
          `<strong>${escapeHtml(activeT.contact.sendFailedPrefix)}</strong> ${errorMessage}`
        );
        showToast(activeT.contact.sendFailedToast, 'error');
      }
    } catch {
      const activeT = getTranslations(getCurrentLanguage());
      setStatus('error', activeT.contact.networkErrorHtml);
      showToast(activeT.contact.networkErrorToast, 'error');
    } finally {
      const activeT = getTranslations(getCurrentLanguage());
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      form.removeAttribute('aria-busy');
      submitBtn.innerHTML = `${uiIcons.send}<span>${escapeHtml(activeT.contact.sendButton)}</span>`;
    }
  });
}

function initImageFallbacks(): void {
  qsa<HTMLImageElement>('img[data-fallback-img]').forEach((img) => {
    const showFallback = (): void => {
      img.hidden = true;
      const placeholder = img.parentElement?.querySelector<HTMLElement>('[data-fallback-placeholder]');
      if (placeholder) placeholder.hidden = false;
    };

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    } else {
      img.addEventListener('error', showFallback, { once: true });
    }
  });
}

function renderPage(lang: Language, options: { preserveVisibility?: boolean } = {}): void {
  syncDocumentMeta(lang);
  mountApp(lang, options.preserveVisibility);
  initImageFallbacks();
  initLanguageToggle();
  initThemeToggle(lang);
  initHeaderAndMobileNav(lang);
  initScrollSpy();
  initScrollReveal();
  initProjectFilters();
  initContactForm(lang);
}

function bootstrap(): void {
  initGlobalListeners();
  renderPage(getCurrentLanguage());
}

bootstrap();
