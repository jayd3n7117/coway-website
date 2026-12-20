'use strict';
(() => {
  const catalogue = document.querySelector('#air-catalogue');
  const product = document.querySelector('#air-product');
  const target = catalogue || product;
  if (!target) return;
  const e = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const photo = (model, filename) => 'assets/air-purifiers/' + encodeURIComponent(model.id) + '/' + encodeURIComponent(filename);
  const details = model => 'air-model.html?model=' + encodeURIComponent(model.id);
  const whatsapp = (model, topic) => 'https://wa.me/601125375633?text=' + encodeURIComponent('Hi, I would like to ask about ' + topic + ' for Coway ' + model.name + ' (' + model.sku + ').');
  const ringgit = amount => 'RM' + Number(amount).toLocaleString('en-MY');

  function renderCatalogue(models) {
    catalogue.innerHTML = models.map(m => '<article class="model-card" data-coverage="' + e(m.coverage) + '">'
      + '<a class="model-media" href="' + details(m) + '" aria-label="View ' + e(m.name) + ' details"><img src="' + photo(m, m.photos[0][0]) + '" alt="Coway ' + e(m.name) + ' air purifier" width="500" height="500" loading="lazy"></a>'
      + '<div class="model-body"><p class="model-format">' + e(m.sku) + '</p><h3>' + e(m.name) + '</h3><p class="model-description">' + e(m.intro) + '</p>'
      + '<ul class="model-features"><li>' + e(m.coverage) + ' m² listed coverage</li><li>' + e(m.modes) + '</li><li>' + e(m.colors) + '</li></ul>'
      + '<div class="model-price"><small>From</small> <strong>' + ringgit(m.price) + '</strong><span>/ month*</span></div><p class="model-terms">' + e(m.plan) + '</p>'
      + '<div class="model-actions"><a class="button primary" href="' + details(m) + '">View details <span aria-hidden="true">↗</span></a><a class="advice-link" href="' + e(whatsapp(m, 'current pricing and availability')) + '">Get advice</a></div></div></article>').join('');
    const cards = [...catalogue.querySelectorAll('.model-card')];
    const filters = [...document.querySelectorAll('[data-air-filter]')];
    function apply(filter) {
      let visible = 0;
      cards.forEach(card => {
        const coverage = Number(card.dataset.coverage);
        card.hidden = filter === 'under' ? coverage >= 80 : filter === 'over' ? coverage < 80 : false;
        if (!card.hidden) visible++;
      });
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.airFilter === filter)));
      document.querySelector('#result-count').textContent = visible + (visible === 1 ? ' model' : ' models');
    }
    filters.forEach(button => button.addEventListener('click', () => apply(button.dataset.airFilter)));
    apply('all');
  }

  function bindGallery(m) {
    const image = document.querySelector('#main-product');
    const caption = document.querySelector('#image-caption');
    const status = document.querySelector('#air-gallery-status');
    const buttons = [...document.querySelectorAll('.air-thumb')];
    let request = 0;
    const select = index => {
      const current = ++request;
      const [file, label] = m.photos[index];
      const next = new Image();
      next.onload = () => {
        if (current !== request) return;
        image.src = next.src;
        image.alt = m.name + ' — ' + label;
        caption.textContent = label;
        status.textContent = label + ' selected';
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      };
      next.onerror = () => { if (current === request) status.textContent = 'This image could not load.'; };
      next.src = photo(m, file);
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(index));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next].focus();
        select(next);
      });
    });
  }

  function renderProduct(m) {
    document.title = m.name + ' Air Purifier | Coway Sales';
    document.querySelector('.header-contact').href = whatsapp(m, 'current offers');
    const [mainFile, mainLabel] = m.photos[0];
    const [storyImage, coverageImage, fitImage] = m.featurePhotos;
    const photoTag = (image, inCard = false) => '<img ' + (inCard ? 'data-card-photo="cover" ' : '')
      + (image.focus ? 'data-photo-focus="' + e(image.focus) + '" ' : '')
      + 'src="' + photo(m, image.file) + '" width="960" height="600" loading="lazy" alt="' + e(image.alt) + '">';
    const card = (title, copy, image) => '<article class="detail-card"><div><h3>' + e(title) + '</h3><p>' + e(copy) + '</p></div>' + photoTag(image, true) + '</article>';
    const specGroup = (title, rows, note = '') => '<section class="air-spec-group"><h3>' + e(title) + '</h3><dl>'
      + rows.map(([name, value]) => '<div><dt>' + e(name) + '</dt><dd>' + e(value) + '</dd></div>').join('')
      + '</dl>' + (note ? '<p class="spec-note">' + e(note) + '</p>' : '') + '</section>';
    const modelSpecs = [['Model', m.sku], ['Listed coverage', m.coverage + ' m²'], ['Colours', m.colors], ['Power consumption', m.power], ['Dimensions (W × D × H)', m.dimensions], ['Net weight', m.weight]];
    const functions = [['Purification function', m.function], ['Sensors', m.sensors], ['Operating modes', m.modes], ['Controls and indicators', m.controls]];
    if (m.noise) functions.push(['Noise level', m.noise]);
    const care = [...m.filterCare];
    if (m.matchingFilters) care.push(['Air Matching options (Heart Service only)', m.matchingFilters.join(', ')]);
    const thumbs = m.photos.map(([file, label], index) => '<button class="air-thumb" type="button" aria-label="Show ' + e(label) + '" aria-pressed="' + (index === 0) + '"><img src="' + photo(m, file) + '" alt="" width="100" height="100"></button>').join('');
    const benefits = m.benefits.map(([label, title, body]) => '<article><span class="benefit-symbol">' + e(label) + '</span><h3>' + e(title) + '</h3><p>' + e(body) + '</p></article>').join('');
    product.innerHTML = '<div class="breadcrumb wrap"><a href="./#coway-category-showcase">Products</a><span aria-hidden="true">/</span><a href="air-purifiers.html#models">Air purifiers</a><span aria-hidden="true">/</span><span>' + e(m.name) + '</span></div>'
      + '<section id="overview" class="product-hero wrap" aria-labelledby="product-title">'
      + '<div class="product-heading"><p class="eyebrow">COWAY AIR PURIFIER</p><h1 id="product-title">' + e(m.name) + '<span class="title-dot">.</span></h1><p class="model">' + e(m.sku + ' · ' + m.colors) + '</p></div>'
      + '<div class="gallery"><div class="gallery-stage"><img id="main-product" src="' + photo(m, mainFile) + '" alt="' + e(m.name + ' — ' + mainLabel) + '" width="1000" height="1000" fetchpriority="high"><span class="image-caption" id="image-caption">' + e(mainLabel) + '</span></div><div class="gallery-thumbs" role="group" aria-label="Product photos">' + thumbs + '</div><p id="air-gallery-status" class="sr-only" aria-live="polite"></p></div>'
      + '<div class="product-summary"><p class="hero-line">' + e(m.intro) + '</p><div class="feature-chips"><span>' + e(m.coverage) + ' m² listed coverage</span><span>' + e(m.power) + '</span></div>'
      + '<div class="price-line"><span id="air-price-label">Rental from</span><div><strong id="air-price">' + ringgit(m.price) + '</strong><span id="air-price-unit">/ month*</span></div></div><p class="price-qualifier" id="air-plan-note">' + e(m.plan) + '. Confirm current terms and availability.</p>'
      + '<fieldset class="plans"><legend>Choose how to make it yours</legend><label class="plan-card"><input type="radio" name="air-plan" value="rental" checked><span><strong>Monthly rental</strong><small>' + e(m.plan) + '</small></span></label><label class="plan-card"><input type="radio" name="air-plan" value="purchase"><span><strong>Outright purchase</strong><small>Ask about current purchase options</small></span></label></fieldset>'
      + '<a id="primary-enquiry" class="button primary" href="' + e(whatsapp(m, 'monthly rental')) + '">Check current offer <span aria-hidden="true">↗</span></a></div></section>'
      + '<nav class="product-nav" aria-label="On this page"><div class="wrap"><span>' + e(m.name) + '</span><div><a href="#features">Features</a><a href="#specifications">Specifications</a><a href="#questions">Questions</a></div></div></nav>'
      + '<section id="offers" class="offers-section wrap" aria-label="Promotion vouchers" aria-busy="true"><p>Loading promotion enquiries…</p></section>'
      + '<section id="features" class="features section-pad"><div class="wrap"><header class="section-heading"><p class="eyebrow">THE EVERYDAY DETAILS</p><h2>What makes ' + e(m.name) + ' easier to live with.</h2><p>' + e(m.intro) + '</p></header><div class="benefit-grid">' + benefits + '</div>'
      + '<div class="feature-story"><div class="air-feature-image">' + photoTag(storyImage) + '</div><div class="story-copy"><p class="eyebrow">DESIGNED AROUND YOUR ROUTINE</p><h2>' + e(m.headline) + '</h2><p>' + e(m.intro) + '</p><a class="text-link" href="#specifications">See the specifications ↓</a></div></div>'
      + '<div class="detail-grid air-detail-grid">' + card(m.coverage + ' m² coverage at a glance.', m.function + ' Coverage as listed by Coway Malaysia.', coverageImage) + card('Made for the right space.', m.fit, fitImage) + '</div></div></section>'
      + '<section id="specifications" class="spec-section section-pad"><div class="wrap spec-layout"><header class="section-heading"><p class="eyebrow">AT A GLANCE</p><h2>Know what you’re bringing home.</h2><p>Compare how this model works, which filters it uses and what to plan for before ordering.</p></header><div class="spec-sheet air-specs">'
      + specGroup('Model and performance', modelSpecs) + specGroup('Functions and controls', functions)
      + specGroup('Filter care', care, 'Replacement intervals are Coway’s recommendations for typical use. Actual filter life depends on conditions and use.') + '</div></div></section>'
      + '<section id="questions" class="faq-section section-pad"><div class="wrap faq-layout"><header class="section-heading"><p class="eyebrow">A LITTLE MORE CLARITY</p><h2>Good questions.</h2></header><div class="faq-list"><details><summary>Will it fit my room?</summary><p>' + e(m.fit) + ' Coverage can vary with room layout and operating conditions.</p></details><details><summary>What is included in the price?</summary><p>Displayed amounts are Coway Malaysia starting rates. Ask your agent about current prices, service, filters, terms and availability before ordering.</p></details></div></div></section>'
      + '<section class="closing wrap"><div><p class="eyebrow">YOUR HOME. YOUR QUESTIONS.</p><h2>Let’s find your fit.</h2><p>Ask a Coway sales agent about ' + e(m.name) + '.</p></div><a class="button primary" href="' + e(whatsapp(m, 'which model suits my room')) + '">Ask about ' + e(m.name) + ' ↗</a></section>';
    product.dispatchEvent(new CustomEvent('product:offers-ready', {bubbles: true, detail: m}));
    bindGallery(m);
    product.querySelectorAll('[name="air-plan"]').forEach(choice => choice.addEventListener('change', () => {
      const rental = choice.value === 'rental';
      document.querySelector('#air-price-label').textContent = rental ? 'Rental from' : 'Outright from';
      document.querySelector('#air-price').textContent = ringgit(rental ? m.price : m.outright);
      document.querySelector('#air-price-unit').textContent = rental ? '/ month*' : '*';
      document.querySelector('#air-plan-note').textContent = rental ? m.plan + '. Confirm current terms and availability.' : 'Manufacturer-listed starting price. Ask about current packages.';
      document.querySelector('#primary-enquiry').href = whatsapp(m, rental ? 'monthly rental' : 'outright purchase');
    }));
    const id = location.hash.slice(1);
    if (['overview', 'features', 'specifications', 'questions'].includes(id)) document.getElementById(id).scrollIntoView();
  }

  fetch('air-purifiers.json?v=3').then(response => {
    if (!response.ok) throw new Error('Air catalogue unavailable');
    return response.json();
  }).then(models => {
    if (catalogue) return renderCatalogue(models);
    const m = models.find(entry => entry.id === new URLSearchParams(location.search).get('model'));
    if (m) renderProduct(m);
    else product.innerHTML = '<div class="empty-state wrap"><h1>Model not found.</h1><a class="button primary" href="air-purifiers.html#models">Browse air purifiers</a></div>';
  }).catch(() => {
    target.innerHTML = '<div class="load-error wrap" role="alert"><h2>We could not load the air purifiers.</h2><p>Please reload this page or ask us for advice.</p></div>';
  }).finally(() => target.setAttribute('aria-busy', 'false'));
})();
