/**
 * output.js — Раздел 4: Постер, карточка соцсетей, выбор композиции, итоговый брендбук и печать.
 */

import {
  LAYOUTS,
  getPaletteById,
  getFontById,
  getLayoutById,
  hexToRgbString,
} from './state.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createGeometricEmblem(palette, layoutId) {
  if (layoutId === 'bold-grid') {
    return `
      <svg class="mockup-emblem" viewBox="0 0 120 120" width="96" height="96" role="img" aria-label="Геометрический знак бренда: солнце и морской горизонт">
        <rect x="6" y="6" width="108" height="108" rx="18" fill="none" stroke="${palette.accentText}" stroke-width="3" opacity="0.5"/>
        <circle cx="60" cy="48" r="22" fill="${palette.secondary}"/>
        <path d="M20 78 Q40 66 60 78 T100 78" fill="none" stroke="${palette.accentText}" stroke-width="5" stroke-linecap="round"/>
        <path d="M26 92 Q43 83 60 92 T94 92" fill="none" stroke="${palette.accentText}" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
      </svg>
    `;
  }

  return `
    <svg class="mockup-emblem" viewBox="0 0 160 90" width="140" height="78" role="img" aria-label="Фирменная графика: волна и луч маяка">
      <rect x="0" y="0" width="160" height="90" rx="12" fill="${palette.accent}"/>
      <circle cx="122" cy="30" r="14" fill="${palette.secondary}"/>
      <path d="M16 64 C42 44, 68 78, 96 58 C114 46, 130 56, 146 48" fill="none" stroke="${palette.accentText}" stroke-width="5" stroke-linecap="round"/>
      <line x1="16" y1="24" x2="72" y2="24" stroke="${palette.accentText}" stroke-width="3" opacity="0.7"/>
      <line x1="16" y1="36" x2="54" y2="36" stroke="${palette.accentText}" stroke-width="3" opacity="0.45"/>
    </svg>
  `;
}

function buildPosterMarkup(state, palette, font) {
  const safeName = escapeHtml(state.name.trim() || 'Название бренда');
  const safeSlogan = escapeHtml(state.slogan.trim() || 'Слоган бренда');
  const safeCharacter = escapeHtml(state.character.trim() || 'Характер бренда');
  const layoutClass = state.layoutId === 'bold-grid' ? 'layout-bold-grid' : 'layout-editorial';

  const isBold = state.layoutId === 'bold-grid';
  const cardStyle = isBold
    ? `background:${palette.accent}; color:${palette.accentText}; border-color:${palette.border};`
    : `background:${palette.surface}; color:${palette.text}; border-color:${palette.border};`;

  const subColor = isBold ? palette.accentText : palette.muted;
  const tagBg = isBold ? palette.bg : palette.accent;
  const tagColor = isBold ? palette.text : palette.accentText;

  return `
    <article class="mockup-poster ${layoutClass}" style="${cardStyle}" aria-label="Учебный постер бренда">
      <div class="poster-top">
        <span class="mockup-eyebrow" style="background:${tagBg}; color:${tagColor};">Афиша · Сезон 2026</span>
        <span class="mockup-coord" style="color:${subColor};">46.75° N · 36.79° E</span>
      </div>

      <div class="poster-hero">
        <div class="poster-graphic">${createGeometricEmblem(palette, state.layoutId)}</div>
        <h4 class="poster-title" style="font-family:${font.family}; font-weight:${state.fontWeight};">${safeName}</h4>
        <p class="poster-slogan" style="color:${subColor};">${safeSlogan}</p>
      </div>

      <div class="poster-footer" style="border-top-color:${isBold ? 'rgba(255,255,255,0.28)' : palette.border};">
        <span class="poster-char" style="color:${subColor};">${safeCharacter}</span>
        <span class="poster-badge" style="background:${palette.secondary}; color:#10203A;">Открыть маршрут ↗</span>
      </div>
    </article>
  `;
}

function buildSocialCardMarkup(state, palette, font) {
  const safeName = escapeHtml(state.name.trim() || 'Название бренда');
  const safeSlogan = escapeHtml(state.slogan.trim() || 'Слоган бренда');
  const firstTag = escapeHtml(
    (state.character.split(/[,;·•]+/)[0] || 'Гид').trim()
  );
  const layoutClass = state.layoutId === 'bold-grid' ? 'layout-bold-grid' : 'layout-editorial';
  const isBold = state.layoutId === 'bold-grid';

  const cardStyle = isBold
    ? `background:${palette.bg}; color:${palette.text}; border-color:${palette.accent};`
    : `background:${palette.bg}; color:${palette.text}; border-color:${palette.border};`;

  return `
    <article class="mockup-social ${layoutClass}" style="${cardStyle}" aria-label="Карточка для соцсетей">
      <div class="social-header">
        <span class="social-handle" style="color:${palette.muted};">@${safeName.toLowerCase().replace(/\s+/g, '_').slice(0, 18)}</span>
        <span class="social-pill" style="background:${palette.secondary}; color:#10203A;">${firstTag}</span>
      </div>

      <div class="social-center" style="${isBold ? `background:${palette.accent}; color:${palette.accentText};` : ''}">
        <h4 class="social-title" style="font-family:${font.family}; font-weight:${state.fontWeight};">${safeName}</h4>
        <p class="social-slogan" style="color:${isBold ? palette.accentText : palette.muted};">${safeSlogan}</p>
      </div>

      <div class="social-footer">
        <span class="social-cta" style="background:${palette.accent}; color:${palette.accentText};">Смотреть гид</span>
        <span class="social-meta" style="color:${palette.muted};">${escapeHtml(palette.name)} · ${escapeHtml(font.name)}</span>
      </div>
    </article>
  `;
}

export function initOutput(store) {
  const layoutSwitcher = document.getElementById('layout-switcher');
  const livePosterSlot = document.getElementById('live-poster-slot');
  const liveSocialSlot = document.getElementById('live-social-slot');

  const finalTitle = document.getElementById('final-brand-title');
  const finalSlogan = document.getElementById('final-brand-slogan');
  const finalBriefGrid = document.getElementById('final-brief-grid');
  const finalPaletteInfo = document.getElementById('final-palette-info');
  const finalPaletteSwatches = document.getElementById('final-palette-swatches');
  const finalTypeInfo = document.getElementById('final-type-info');
  const finalTypeSample = document.getElementById('final-type-sample');
  const finalPosterSlot = document.getElementById('final-poster-slot');
  const finalSocialSlot = document.getElementById('final-social-slot');
  const printButtons = document.querySelectorAll('[data-action="print-pdf"]');

  printButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });

  function renderLayoutSwitcher(selectedLayoutId) {
    if (!layoutSwitcher) return;
    layoutSwitcher.innerHTML = '';

    LAYOUTS.forEach((layout) => {
      const isSelected = layout.id === selectedLayoutId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `layout-card${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));

      btn.innerHTML = `
        <span class="layout-card-head">
          <strong>${layout.name}</strong>
          <span class="selection-badge">${isSelected ? 'Активна ✓' : 'Выбрать'}</span>
        </span>
        <span class="layout-card-desc">${layout.description}</span>
      `;

      btn.addEventListener('click', () => {
        store.setState({ layoutId: layout.id });
      });

      layoutSwitcher.appendChild(btn);
    });
  }

  function render(state) {
    const palette = getPaletteById(state.paletteId);
    const font = getFontById(state.fontId);
    const layout = getLayoutById(state.layoutId);

    renderLayoutSwitcher(layout.id);

    const posterHtml = buildPosterMarkup(state, palette, font);
    const socialHtml = buildSocialCardMarkup(state, palette, font);

    if (livePosterSlot) livePosterSlot.innerHTML = posterHtml;
    if (liveSocialSlot) liveSocialSlot.innerHTML = socialHtml;

    if (finalTitle) {
      finalTitle.textContent = state.name.trim() || 'Название бренда не указано';
      finalTitle.style.fontFamily = font.family;
      finalTitle.style.fontWeight = String(state.fontWeight);
    }
    if (finalSlogan) {
      finalSlogan.textContent = state.slogan.trim() || 'Слоган не указан';
    }

    if (finalBriefGrid) {
      const items = [
        { label: 'Название', value: state.name.trim() || '—' },
        { label: 'Слоган', value: state.slogan.trim() || '—' },
        { label: 'Целевая аудитория', value: state.audience.trim() || '—' },
        { label: 'Цель бренда', value: state.goal.trim() || '—' },
        { label: 'Характер', value: state.character.trim() || '—' },
        { label: 'Выбранная композиция', value: layout.name },
      ];
      finalBriefGrid.innerHTML = items
        .map(
          (item) => `
          <div class="summary-item">
            <dt>${escapeHtml(item.label)}</dt>
            <dd>${escapeHtml(item.value)}</dd>
          </div>
        `
        )
        .join('');
    }

    if (finalPaletteInfo) {
      finalPaletteInfo.textContent = `${palette.name} — ${palette.mood} (контраст текста: ${palette.contrastMain}, акцента: ${palette.contrastAccent})`;
    }

    if (finalPaletteSwatches) {
      const swatches = [
        { label: 'Фон', hex: palette.bg },
        { label: 'Поверхность', hex: palette.surface },
        { label: 'Текст', hex: palette.text },
        { label: 'Акцент', hex: palette.accent },
        { label: 'Доп. цвет', hex: palette.secondary },
      ];
      finalPaletteSwatches.innerHTML = swatches
        .map(
          (sw) => `
          <div class="final-swatch">
            <span class="final-swatch-color" style="background:${sw.hex};" aria-hidden="true"></span>
            <strong>${sw.label}</strong>
            <code>${sw.hex}</code>
            <span class="final-swatch-rgb">${hexToRgbString(sw.hex)}</span>
          </div>
        `
        )
        .join('');
    }

    if (finalTypeInfo) {
      finalTypeInfo.textContent = `${font.name} (${font.category}) · Размер пробы: ${state.fontSize}px · Насыщенность: ${state.fontWeight}`;
    }

    if (finalTypeSample) {
      finalTypeSample.style.fontFamily = font.family;
      finalTypeSample.style.fontWeight = String(state.fontWeight);
      finalTypeSample.textContent =
        state.previewText.trim() || 'Образец фирменной типографики бренда.';
    }

    if (finalPosterSlot) finalPosterSlot.innerHTML = posterHtml;
    if (finalSocialSlot) finalSocialSlot.innerHTML = socialHtml;
  }

  render(store.getState());
  return store.subscribe(render);
}
