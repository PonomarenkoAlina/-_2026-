/**
 * color.js — Раздел 2: Выбор палитры, коды HEX/RGB и интерактивные примеры применения.
 */

import { PALETTES, getPaletteById, hexToRgbString } from './state.js';

export function initColor(store) {
  const paletteGrid = document.getElementById('palette-grid');
  const sampleCard = document.getElementById('color-sample-card');
  const sampleBadge = document.getElementById('color-sample-badge');
  const sampleTitle = document.getElementById('color-sample-title');
  const sampleBody = document.getElementById('color-sample-body');
  const samplePrimaryBtn = document.getElementById('color-sample-btn-primary');
  const sampleGhostBtn = document.getElementById('color-sample-btn-ghost');
  const sampleFeedback = document.getElementById('color-sample-feedback');
  const tokenTable = document.getElementById('color-token-list');

  if (samplePrimaryBtn) {
    samplePrimaryBtn.addEventListener('click', () => {
      const palette = getPaletteById(store.getState().paletteId);
      if (sampleFeedback) {
        sampleFeedback.textContent = `Акцентная кнопка (${palette.accent}) — контраст ${palette.contrastAccent}.`;
      }
    });
  }

  if (sampleGhostBtn) {
    sampleGhostBtn.addEventListener('click', () => {
      const palette = getPaletteById(store.getState().paletteId);
      if (sampleFeedback) {
        sampleFeedback.textContent = `Вторичная кнопка на поверхности (${palette.surface}) с текстом ${palette.text}.`;
      }
    });
  }

  function applyThemeVariables(palette) {
    const root = document.documentElement;
    root.style.setProperty('--brand-bg', palette.bg);
    root.style.setProperty('--brand-surface', palette.surface);
    root.style.setProperty('--brand-text', palette.text);
    root.style.setProperty('--brand-muted', palette.muted);
    root.style.setProperty('--brand-accent', palette.accent);
    root.style.setProperty('--brand-accent-text', palette.accentText);
    root.style.setProperty('--brand-secondary', palette.secondary);
    root.style.setProperty('--brand-border', palette.border);
    root.dataset.theme = palette.id === 'night-pier' ? 'dark' : 'light';
  }

  function renderPaletteCards(selectedId) {
    if (!paletteGrid) return;
    paletteGrid.innerHTML = '';

    PALETTES.forEach((palette) => {
      const isSelected = palette.id === selectedId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `palette-card${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.dataset.paletteId = palette.id;

      btn.innerHTML = `
        <span class="palette-swatches" aria-hidden="true">
          <span class="swatch-block" style="background:${palette.bg}; border-color:${palette.border};"></span>
          <span class="swatch-block" style="background:${palette.text};"></span>
          <span class="swatch-block" style="background:${palette.accent};"></span>
          <span class="swatch-block" style="background:${palette.secondary};"></span>
        </span>
        <span class="palette-card-head">
          <strong class="palette-card-name">${palette.name}</strong>
          <span class="selection-badge">${isSelected ? 'Выбрано ✓' : 'Выбрать'}</span>
        </span>
        <span class="palette-card-mood">${palette.mood}</span>
        <span class="palette-card-meta">
          <span>Текст: ${palette.contrastMain}</span>
          <span>Акцент: ${palette.contrastAccent}</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        store.setState({ paletteId: palette.id });
        if (sampleFeedback) {
          sampleFeedback.textContent = `Применена палитра «${palette.name}».`;
        }
      });

      paletteGrid.appendChild(btn);
    });
  }

  function renderSample(state, palette) {
    const brandName = state.name.trim() || 'Название бренда';
    const slogan = state.slogan.trim() || 'Ваш слоган появится здесь';

    if (sampleCard) {
      sampleCard.style.backgroundColor = palette.bg;
      sampleCard.style.color = palette.text;
      sampleCard.style.borderColor = palette.border;
    }
    if (sampleBadge) {
      sampleBadge.textContent = `${palette.name} · Контраст ${palette.contrastMain}`;
      sampleBadge.style.backgroundColor = palette.surface;
      sampleBadge.style.color = palette.text;
      sampleBadge.style.borderColor = palette.border;
    }
    if (sampleTitle) {
      sampleTitle.textContent = `${brandName} — ${slogan}`;
      sampleTitle.style.color = palette.text;
    }
    if (sampleBody) {
      sampleBody.style.color = palette.muted;
      sampleBody.textContent =
        'Основной текст на фоне палитры остаётся контрастным и легко читается на мобильном экране, в вебе и на печати.';
    }
    if (samplePrimaryBtn) {
      samplePrimaryBtn.style.backgroundColor = palette.accent;
      samplePrimaryBtn.style.color = palette.accentText;
      samplePrimaryBtn.style.borderColor = palette.accent;
    }
    if (sampleGhostBtn) {
      sampleGhostBtn.style.backgroundColor = palette.surface;
      sampleGhostBtn.style.color = palette.text;
      sampleGhostBtn.style.borderColor = palette.text;
    }

    if (tokenTable) {
      const tokens = [
        { role: 'Фон', hex: palette.bg },
        { role: 'Поверхность', hex: palette.surface },
        { role: 'Основной текст', hex: palette.text },
        { role: 'Акцент', hex: palette.accent },
        { role: 'Доп. акцент', hex: palette.secondary },
      ];
      tokenTable.innerHTML = tokens
        .map(
          (t) => `
          <div class="token-chip">
            <span class="token-dot" style="background:${t.hex};" aria-hidden="true"></span>
            <div class="token-info">
              <span class="token-role">${t.role}</span>
              <code class="token-code">${t.hex} · ${hexToRgbString(t.hex)}</code>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  function render(state) {
    const palette = getPaletteById(state.paletteId);
    applyThemeVariables(palette);
    renderPaletteCards(palette.id);
    renderSample(state, palette);
  }

  render(store.getState());
  return store.subscribe(render);
}
