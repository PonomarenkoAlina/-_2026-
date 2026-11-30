/**
 * typography.js — Раздел 3: Выбор кириллического шрифта, размера, насыщенности и проба текста.
 */

import { FONTS, WEIGHTS, getFontById } from './state.js';

export function initTypography(store) {
  const fontGrid = document.getElementById('font-grid');
  const previewInput = document.getElementById('field-preview-text');
  const sizeInput = document.getElementById('field-font-size');
  const sizeOutput = document.getElementById('font-size-output');
  const weightGroup = document.getElementById('font-weight-group');
  const specimenText = document.getElementById('type-specimen-text');
  const specimenMeta = document.getElementById('type-specimen-meta');

  if (previewInput) {
    previewInput.addEventListener('input', (event) => {
      store.setState({ previewText: event.target.value });
    });
  }

  if (sizeInput) {
    sizeInput.addEventListener('input', (event) => {
      const value = Number(event.target.value);
      store.setState({ fontSize: value });
    });
  }

  function renderFontCards(selectedId) {
    if (!fontGrid) return;
    fontGrid.innerHTML = '';

    FONTS.forEach((font) => {
      const isSelected = font.id === selectedId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `font-card${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.dataset.fontId = font.id;

      btn.innerHTML = `
        <span class="font-card-head">
          <strong class="font-card-name">${font.name}</strong>
          <span class="selection-badge">${isSelected ? 'Выбрано ✓' : 'Выбрать'}</span>
        </span>
        <span class="font-card-sample" style="font-family:${font.family};">${font.sample}</span>
        <span class="font-card-category">${font.category}</span>
        <span class="font-card-desc">${font.description}</span>
      `;

      btn.addEventListener('click', () => {
        store.setState({ fontId: font.id });
      });

      fontGrid.appendChild(btn);
    });
  }

  function renderWeightButtons(selectedWeight) {
    if (!weightGroup) return;
    weightGroup.innerHTML = '';

    WEIGHTS.forEach((weight) => {
      const isSelected = weight.value === selectedWeight;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip-btn${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.textContent = weight.label;

      btn.addEventListener('click', () => {
        store.setState({ fontWeight: weight.value });
      });

      weightGroup.appendChild(btn);
    });
  }

  function applyTypographyVariables(state, font) {
    const root = document.documentElement;
    const ratio = (state.fontSize - 20) / (56 - 20);
    const mockupScale = (0.84 + ratio * 0.34).toFixed(3);

    root.style.setProperty('--mockup-font', font.family);
    root.style.setProperty('--mockup-weight', String(state.fontWeight));
    root.style.setProperty('--mockup-scale', mockupScale);
  }

  function render(state) {
    const font = getFontById(state.fontId);
    applyTypographyVariables(state, font);
    renderFontCards(font.id);
    renderWeightButtons(state.fontWeight);

    if (previewInput && previewInput.value !== state.previewText) {
      previewInput.value = state.previewText;
    }
    if (sizeInput && Number(sizeInput.value) !== state.fontSize) {
      sizeInput.value = String(state.fontSize);
    }
    if (sizeOutput) {
      sizeOutput.textContent = `${state.fontSize} px`;
    }
    if (specimenText) {
      specimenText.style.fontFamily = font.family;
      specimenText.style.fontSize = `${state.fontSize}px`;
      specimenText.style.fontWeight = String(state.fontWeight);
      specimenText.textContent =
        state.previewText.trim() || 'Введите произвольный текст выше, чтобы проверить начертание.';
    }
    if (specimenMeta) {
      specimenMeta.textContent = `${font.name} · ${state.fontSize}px · Насыщенность ${state.fontWeight} · Кириллица (${font.source})`;
    }
  }

  render(store.getState());
  return store.subscribe(render);
}
