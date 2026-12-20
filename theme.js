'use strict';

(() => {
  const key = 'coway-sales-theme';
  const root = document.documentElement;
  let theme = 'light';
  try {
    if (localStorage.getItem(key) === 'dark') theme = 'dark';
  } catch {
    // The switch still works for this page if browser storage is blocked.
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;
    const show = value => {
      theme = value === 'dark' ? 'dark' : 'light';
      root.dataset.theme = theme;
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    };
    show(theme);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      show(theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, theme); } catch { /* Storage unavailable. */ }
    });
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) show(event.newValue);
    });
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      try { show(localStorage.getItem(key)); } catch { /* Storage unavailable. */ }
    });
  }, {once:true});
})();
