'use strict';

// Only catalogue matches get a product canonical. Ignore tracking parameters and tabs.
function setProductMetadata(model, category, description) {
  const name = model.name.startsWith('Coway ') ? model.name : 'Coway ' + model.name;
  document.title = name + (name.toLowerCase().includes(category.toLowerCase()) ? '' : ' ' + category) + ' | Malaysia';
  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  const url = new URL(location.pathname.replace(/\.html$/, ''), 'https://coway-website.pages.dev/');
  url.searchParams.set('model', model.id);
  canonical.href = url.href;
  const meta = document.createElement('meta');
  meta.name = 'description';
  meta.content = name + ' (' + model.sku + '). ' + description + ' Check specifications and rental terms with an independent sales agent.';
  document.head.append(canonical, meta);
}

function missingModel() {
  const meta = document.createElement('meta');
  meta.name = 'robots';
  meta.content = 'noindex';
  document.head.append(meta);
}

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
    const nav = document.querySelector('.site-header nav, .slider-section-links');
    if (nav) enableProducts(nav);
    if (document.body.classList.contains('catalogue-page')) {
      // The range and purifier catalogues render after their JSON arrives.
      const ready = () => {
        const cards = [...document.querySelectorAll('.catalogue-grid .model-card')];
        if (!cards.length) return;
        observer.disconnect();
        if (cards.length > 1) enableComparison(cards);
      };
      const observer = new MutationObserver(ready);
      observer.observe(document.querySelector('main'), {childList:true, subtree:true});
      ready();
    }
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

  function enableProducts(nav) {
    const home = nav.querySelector('a[href="#coway-category-showcase"]');
    const menu = document.createElement('details');
    menu.className = 'product-picker';
    menu.innerHTML = '<summary>Products</summary><div class="product-options"></div>';
    const trigger = menu.querySelector('summary');
    const panel = menu.querySelector('.product-options');
    const categories = [
      ['Water Purifiers', 'water-purifiers.html'],
      ['Air Purifiers', 'air-purifiers.html'],
      ['Outdoor Filters', 'outdoor-filters.html'],
      ['Air Conditioners', 'air-conditioners.html'],
      ['BEREX Mattresses', 'mattresses.html'],
      ['Massage Chairs', 'massage.html'],
      ['Laundry', 'laundry.html'],
      ['Refrigerators', 'refrigerators.html'],
      ['Dehumidifiers', 'dehumidifiers.html'],
      ['Hands-free Bidets', 'bidets.html']
    ];
    for (const [label, href] of [['All products', './#coway-category-showcase'], ...categories]) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      if (label === 'All products') link.className = 'all-products';
      else if (location.pathname === link.pathname) link.setAttribute('aria-current', 'page');
      panel.append(link);
    }
    if (home) home.replaceWith(menu);
    else nav.querySelector('a').after(menu);

    function position() {
      if (!menu.open) return;
      const box = trigger.getBoundingClientRect();
      const edge = document.documentElement.clientWidth - panel.offsetWidth - 12;
      const x = Math.max(12, Math.min(box.left - 16, edge));
      panel.style.left = (x - menu.getBoundingClientRect().left) + 'px';
      panel.style.maxHeight = Math.max(90, window.innerHeight - box.bottom - 22) + 'px';
    }
    menu.addEventListener('toggle', position);
    window.addEventListener('resize', position);
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('.product-options a')) menu.open = false;
    });
    document.addEventListener('focusin', event => {
      if (!menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        trigger.focus();
      }
    });
    window.addEventListener('pageshow', () => { menu.open = false; });
  }

  function enableComparison(cards) {
    const selected = new Set();
    const tray = document.createElement('aside');
    tray.className = 'compare-tray';
    tray.hidden = true;
    tray.innerHTML = '<span role="status"></span><button type="button" class="compare-open">Compare</button><button type="button" class="compare-clear">Clear</button>';
    const dialog = document.createElement('dialog');
    dialog.className = 'compare-dialog';
    dialog.setAttribute('aria-labelledby', 'compare-title');
    dialog.innerHTML = '<form method="dialog"><h2 id="compare-title">Compare models</h2><button>Close</button></form><div class="compare-pair"></div>';
    document.body.append(tray, dialog);
    const open = tray.querySelector('.compare-open');
    const status = tray.querySelector('[role=status]');
    const name = card => card.querySelector('h3').textContent;
    const controls = cards.map(card => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'compare-choice';
      button.setAttribute('aria-label', 'Compare ' + name(card));
      button.setAttribute('aria-pressed', 'false');
      button.textContent = 'Compare';
      card.querySelector('.model-body').append(button);
      button.addEventListener('click', () => {
        if (selected.has(card)) selected.delete(card);
        else if (selected.size < 2) selected.add(card);
        update();
      });
      return button;
    });
    function update() {
      controls.forEach((button, i) => {
        const on = selected.has(cards[i]);
        button.setAttribute('aria-pressed', String(on));
        button.disabled = !on && selected.size === 2;
        button.textContent = on ? 'Selected' : 'Compare';
      });
      tray.hidden = !selected.size;
      open.disabled = selected.size !== 2;
      status.textContent = selected.size === 1 ? 'Choose one more model' : '2 models selected';
    }
    tray.querySelector('.compare-clear').addEventListener('click', () => {
      const first = [...selected].find(card => !card.hidden);
      selected.clear();
      update();
      (first?.querySelector('.compare-choice') || document.querySelector('.model-card:not([hidden]) .compare-choice'))?.focus();
    });
    open.addEventListener('click', () => {
      const pair = dialog.querySelector('.compare-pair');
      pair.replaceChildren();
      for (const card of selected) {
        const column = document.createElement('section');
        const image = card.querySelector('.model-media img').cloneNode();
        image.loading = 'eager';
        const link = document.createElement('a');
        link.href = card.querySelector('.model-media').href;
        link.textContent = 'View details';
        link.setAttribute('aria-label', 'View details for ' + name(card));
        column.append(image, card.querySelector('h3').cloneNode(true), link);
        for (const item of card.querySelectorAll('.model-format, .model-features, .model-price, .model-terms')) {
          column.append(item.cloneNode(true));
        }
        pair.append(column);
      }
      dialog.showModal();
    });
  }
})();
