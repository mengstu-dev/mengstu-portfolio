import { escapeHtml } from '../utils/dom';
import { uiIcons } from './icons';

export type ToastTone = 'info' | 'warning' | 'success' | 'error';

let containerEl: HTMLElement | null = null;

function ensureContainer(): HTMLElement {
  if (containerEl && document.body.contains(containerEl)) {
    return containerEl;
  }
  const el = document.createElement('div');
  el.className = 'toast-container';
  el.setAttribute('aria-live', 'polite');
  el.setAttribute('aria-atomic', 'false');
  document.body.appendChild(el);
  containerEl = el;
  return el;
}

export function showToast(message: string, tone: ToastTone = 'info', durationMs = 4600): void {
  const container = ensureContainer();

  const icon =
    tone === 'success'
      ? uiIcons.checkCircle
      : tone === 'error'
        ? uiIcons.alertCircle
        : uiIcons.info;

  const toast = document.createElement('div');
  toast.className = `toast toast--${tone}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => {
      toast.remove();
    }, 220);
  }, durationMs);
}
