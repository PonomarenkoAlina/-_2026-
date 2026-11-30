/**
 * main.js — Точка входа: инициализация состояния, 4 разделов, автосохранения и сброса.
 */

import { createStore } from './state.js';
import { loadDraft, saveDraft, clearDraft } from './storage.js';
import { initBrief } from './brief.js';
import { initColor } from './color.js';
import { initTypography } from './typography.js';
import { initOutput } from './output.js';

const storageBanner = document.getElementById('storage-warning');
const statusMessage = document.getElementById('save-status');
const resetButtons = document.querySelectorAll('[data-action="reset-demo"]');

function showStorageWarning(message) {
  if (!storageBanner) return;
  if (message) {
    storageBanner.textContent = message;
    storageBanner.hidden = false;
  } else {
    storageBanner.textContent = '';
    storageBanner.hidden = true;
  }
}

function setStatus(text) {
  if (statusMessage) {
    statusMessage.textContent = text;
  }
}

const loaded = loadDraft();
const store = createStore(loaded.state);

if (loaded.warning) {
  showStorageWarning(loaded.warning);
  setStatus('Работа без сохранения (загружена демо-версия)');
} else if (loaded.restored) {
  setStatus('Восстановлен сохранённый черновик из этого браузера');
} else {
  setStatus('Открыт демонстрационный бренд · изменения сохраняются автоматически');
}

initBrief(store);
initColor(store);
initTypography(store);
initOutput(store);

store.subscribe((nextState) => {
  const result = saveDraft(nextState);
  if (result.ok) {
    const now = new Date().toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setStatus(`Черновик сохранён локально в ${now}`);
  } else {
    showStorageWarning(result.warning);
    setStatus('Изменения активны на странице, но не сохраняются в браузере');
  }
});

resetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cleared = clearDraft();
    store.reset();
    if (cleared.warning) {
      showStorageWarning(cleared.warning);
    } else {
      showStorageWarning(null);
    }
    setStatus('Восстановлена демонстрационная версия бренда');
  });
});

const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === id;
          link.classList.toggle('is-active', isCurrent);
          if (isCurrent) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-25% 0px -60% 0px' }
  );
  sections.forEach((sec) => observer.observe(sec));
}
