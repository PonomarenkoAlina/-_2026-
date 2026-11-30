/**
 * storage.js — Сохранение, загрузка и сброс черновика в localStorage.
 * Корректно обрабатывает недоступное или повреждённое хранилище без остановки работы сайта.
 */

import { DEMO_STATE, STORAGE_KEY, sanitizeState } from './state.js';

export function loadDraft() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return {
        state: { ...DEMO_STATE },
        restored: false,
        warning: null,
      };
    }

    const parsed = JSON.parse(raw);
    const clean = sanitizeState(parsed);
    if (!clean) {
      return {
        state: { ...DEMO_STATE },
        restored: false,
        warning:
          'Сохранённые данные в хранилище повреждены — загружена демонстрационная версия. Вы можете продолжить работу.',
      };
    }

    return {
      state: clean,
      restored: true,
      warning: null,
    };
  } catch (error) {
    return {
      state: { ...DEMO_STATE },
      restored: false,
      warning:
        'Хранилище браузера недоступно или содержит повреждённые данные — загружена демонстрационная версия. Работа конструктора продолжается без автосохранения.',
    };
  }
}

export function saveDraft(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true, warning: null };
  } catch (error) {
    return {
      ok: false,
      warning:
        'Не удалось сохранить черновик в localStorage (хранилище заблокировано или переполнено). Вы можете продолжить работу и сохранить результат через «Печать / PDF».',
    };
  }
}

export function clearDraft() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ok: true, warning: null };
  } catch (error) {
    return {
      ok: false,
      warning:
        'Не удалось очистить localStorage, но настройки на странице сброшены к демонстрационным.',
    };
  }
}
