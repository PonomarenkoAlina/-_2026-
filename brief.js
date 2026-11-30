/**
 * brief.js — Раздел 1: Первый экран, бриф бренда и валидация обязательных полей.
 */

export function initBrief(store) {
  const fields = {
    name: document.getElementById('field-name'),
    slogan: document.getElementById('field-slogan'),
    audience: document.getElementById('field-audience'),
    goal: document.getElementById('field-goal'),
    character: document.getElementById('field-character'),
  };

  const errors = {
    name: document.getElementById('error-name'),
    slogan: document.getElementById('error-slogan'),
  };

  const heroName = document.getElementById('hero-brand-name');
  const heroSlogan = document.getElementById('hero-brand-slogan');
  const heroTags = document.getElementById('hero-character-tags');

  function validateRequired(key, value) {
    const input = fields[key];
    const errorEl = errors[key];
    if (!input || !errorEl) return true;

    const isEmpty = value.trim().length === 0;
    if (isEmpty) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('input-invalid');
      errorEl.hidden = false;
      errorEl.textContent =
        key === 'name'
          ? 'Укажите название бренда — оно отображается в макетах и итоговом брендбуке.'
          : 'Добавьте слоган бренда — он помогает передать главную идею на постере и карточке.';
      return false;
    }

    input.removeAttribute('aria-invalid');
    input.classList.remove('input-invalid');
    errorEl.hidden = true;
    errorEl.textContent = '';
    return true;
  }

  Object.entries(fields).forEach(([key, input]) => {
    if (!input) return;
    input.addEventListener('input', (event) => {
      const value = event.target.value;
      if (key === 'name' || key === 'slogan') {
        validateRequired(key, value);
      }
      store.setState({ [key]: value });
    });

    if (key === 'name' || key === 'slogan') {
      input.addEventListener('blur', (event) => {
        validateRequired(key, event.target.value);
      });
    }
  });

  function render(state) {
    Object.entries(fields).forEach(([key, input]) => {
      if (input && input.value !== state[key]) {
        input.value = state[key];
      }
    });

    validateRequired('name', state.name);
    validateRequired('slogan', state.slogan);

    if (heroName) {
      heroName.textContent = state.name.trim() || 'Название бренда';
    }
    if (heroSlogan) {
      heroSlogan.textContent = state.slogan.trim() || 'Добавьте слоган в форме брифа ниже';
    }
    if (heroTags) {
      const rawTags = state.character
        .split(/[,;·•]+/)
        .map((t) => t.trim())
        .filter(Boolean);
      heroTags.innerHTML = '';
      const list = rawTags.length ? rawTags : ['Характер не указан'];
      list.slice(0, 6).forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'pill-tag';
        span.textContent = tag;
        heroTags.appendChild(span);
      });
    }
  }

  render(store.getState());
  return store.subscribe(render);
}
