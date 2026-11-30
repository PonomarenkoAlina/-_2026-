/**
 * state.js — Единая модель данных, палитры, шрифты, композиции и демо-бренд.
 */

export const STORAGE_KEY = 'brandbook-draft';

export const PALETTES = [
  {
    id: 'azov-cobalt',
    name: 'Азовский кобальт',
    mood: 'Чистый свет, морская глубина и тёплый известняк набережной',
    bg: '#F7F4EE',
    surface: '#FFFFFF',
    text: '#10203A',
    muted: '#44556E',
    accent: '#1446A0',
    accentText: '#FFFFFF',
    secondary: '#E3B23C',
    border: '#D6D0C4',
    contrastMain: '14.8:1 (AAA)',
    contrastAccent: '8.7:1 (AAA)',
  },
  {
    id: 'spit-terracotta',
    name: 'Закат на Косе',
    mood: 'Тёплая глина, вечерний берег и спокойная морская бирюза',
    bg: '#FCF6F0',
    surface: '#FFFFFF',
    text: '#261712',
    muted: '#5F463D',
    accent: '#B83B1D',
    accentText: '#FFFFFF',
    secondary: '#2A6F72',
    border: '#E5D4C8',
    contrastMain: '16.1:1 (AAA)',
    contrastAccent: '5.7:1 (AA+)',
  },
  {
    id: 'night-pier',
    name: 'Ночной причал',
    mood: 'Контраст тёмного моря и сигнального света маяка',
    bg: '#0E1726',
    surface: '#17243A',
    text: '#F4F2EC',
    muted: '#B7C4D6',
    accent: '#D6FF4D',
    accentText: '#0E1726',
    secondary: '#5CE1E6',
    border: '#2C3E5C',
    contrastMain: '16.0:1 (AAA)',
    contrastAccent: '15.6:1 (AAA)',
  },
  {
    id: 'steppe-sage',
    name: 'Степь и соль',
    mood: 'Минеральный туман лиманов, травы косы и глубокая хвоя',
    bg: '#EFF3EC',
    surface: '#FAFCF8',
    text: '#13261E',
    muted: '#3D574C',
    accent: '#1C6651',
    accentText: '#FFFFFF',
    secondary: '#D96B27',
    border: '#CCD6C8',
    contrastMain: '14.1:1 (AAA)',
    contrastAccent: '6.8:1 (AA+)',
  },
];

export const FONTS = [
  {
    id: 'unbounded',
    name: 'Unbounded',
    category: 'Выразительный широкий гротеск',
    description: 'Уверенный акцидентный характер для крупных заголовков, афиш и городской навигации.',
    family: "'Unbounded', 'Arial Black', sans-serif",
    sample: 'Аа Бб Вв · 2026',
    source: 'Google Fonts (SIL OFL)',
  },
  {
    id: 'golos',
    name: 'Golos Text',
    category: 'Современный неогротеск',
    description: 'Чистая геометрия и высокая читаемость в интерфейсах, путеводителях и длинных текстах.',
    family: "'Golos Text', system-ui, -apple-system, sans-serif",
    sample: 'Аа Бб Вв · 2026',
    source: 'Google Fonts (SIL OFL)',
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    category: 'Контрастная антиква',
    description: 'Редакционная интонация для культурных маршрутов, открыток и историй о городе.',
    family: "'Cormorant Garamond', Georgia, serif",
    sample: 'Аа Бб Вв · 2026',
    source: 'Google Fonts (SIL OFL)',
  },
];

export const WEIGHTS = [
  { value: 400, label: '400 · Обычный' },
  { value: 600, label: '600 · Полужирный' },
  { value: 700, label: '700 · Жирный' },
];

export const LAYOUTS = [
  {
    id: 'editorial',
    name: 'Редакционная сетка',
    description: 'Асимметричная вёрстка с акцентом на левый край, ритм типографики и геометрический знак.',
  },
  {
    id: 'bold-grid',
    name: 'Смелый центр',
    description: 'Модульная рамка, центрированная типографика и контрастный цветовой блок.',
  },
];

export const DEMO_STATE = Object.freeze({
  name: 'Бердянск',
  slogan: 'Море ближе, чем кажется',
  audience: 'Путешественники, семьи и молодые исследователи, ищущие тёплое море, прогулки по косе и живую атмосферу южного города.',
  goal: 'Сформировать целостный современный образ города у Азовского моря и сделать туристические маршруты, навигацию и события узнаваемыми.',
  character: 'Открытый, солнечный, живой',
  paletteId: 'azov-cobalt',
  fontId: 'unbounded',
  fontSize: 32,
  fontWeight: 700,
  layoutId: 'editorial',
  previewText: 'Тёплый ветер с Азовского моря, маяк на косе и вечерняя набережная.',
});

export function getPaletteById(id) {
  return PALETTES.find((item) => item.id === id) || PALETTES[0];
}

export function getFontById(id) {
  return FONTS.find((item) => item.id === id) || FONTS[0];
}

export function getLayoutById(id) {
  return LAYOUTS.find((item) => item.id === id) || LAYOUTS[0];
}

export function hexToRgbString(hex) {
  const clean = String(hex).replace('#', '');
  if (clean.length !== 6) return '';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

export function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const validPalette = PALETTES.some((p) => p.id === raw.paletteId)
    ? raw.paletteId
    : DEMO_STATE.paletteId;
  const validFont = FONTS.some((f) => f.id === raw.fontId)
    ? raw.fontId
    : DEMO_STATE.fontId;
  const validLayout = LAYOUTS.some((l) => l.id === raw.layoutId)
    ? raw.layoutId
    : DEMO_STATE.layoutId;

  const parsedSize = Number(raw.fontSize);
  const validSize = Number.isFinite(parsedSize)
    ? Math.min(56, Math.max(20, Math.round(parsedSize)))
    : DEMO_STATE.fontSize;

  const parsedWeight = Number(raw.fontWeight);
  const validWeight = WEIGHTS.some((w) => w.value === parsedWeight)
    ? parsedWeight
    : DEMO_STATE.fontWeight;

  return {
    name: typeof raw.name === 'string' ? raw.name : DEMO_STATE.name,
    slogan: typeof raw.slogan === 'string' ? raw.slogan : DEMO_STATE.slogan,
    audience: typeof raw.audience === 'string' ? raw.audience : DEMO_STATE.audience,
    goal: typeof raw.goal === 'string' ? raw.goal : DEMO_STATE.goal,
    character: typeof raw.character === 'string' ? raw.character : DEMO_STATE.character,
    paletteId: validPalette,
    fontId: validFont,
    fontSize: validSize,
    fontWeight: validWeight,
    layoutId: validLayout,
    previewText: typeof raw.previewText === 'string' ? raw.previewText : DEMO_STATE.previewText,
  };
}

export function createStore(initialState) {
  let state = { ...DEMO_STATE, ...initialState };
  const listeners = new Set();

  return {
    getState() {
      return state;
    },
    setState(patch) {
      state = { ...state, ...patch };
      listeners.forEach((fn) => fn(state));
    },
    reset() {
      state = { ...DEMO_STATE };
      listeners.forEach((fn) => fn(state));
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
