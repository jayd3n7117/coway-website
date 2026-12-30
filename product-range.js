'use strict';
(() => {
  const root = document.querySelector('#range-content');
  const links = {
    dehumidifiers: 'Dehumidifiers', 'air-conditioners': 'Air Conditioners', mattresses: 'BEREX Mattresses',
    massage: 'BEREX Massage', laundry: 'Laundry', refrigerators: 'Refrigerators', bidets: 'Hands-free Bidets'
  };
  const heroes = {
    dehumidifiers: ['Keep indoor moisture in check.', 'Explore the 39 L inverter dehumidifier, from everyday humidity control to laundry drying.'],
    'air-conditioners': ['Find the right cooling for your space.', 'Compare the X-Series, Z-Series, P-Series and F-Series by room size, finish and rental plan.'],
    mattresses: ['Find the right mattress for the way you sleep.', 'Compare BEREX mattresses by size, firmness and support.'],
    massage: ['Make time to unwind at home.', 'Compare BEREX massage chairs and the foldable massage bed by features and the space they need.'],
    laundry: ['Find the right fit for laundry day.', 'Compare front-load washing and washer-dryer options by wash capacity, dry capacity and features.'],
    refrigerators: ['Make room for the way you shop and cook.', 'Compare multi-door and side-by-side models by capacity, storage and kitchen fit.'],
    bidets: ['Find the right fit for your bathroom.', 'Compare battery-powered and electronic bidet seats by controls, seat shape and installation needs.']
  };
  const fit = {
    dehumidifiers: 'Check room size and ventilation, and decide whether you will empty the tank or use a drain hose.',
    'air-conditioners': 'An installer can check the room, electrical supply and clearance for both units.',
    mattresses: 'Check the mattress size, bed frame and access to the bedroom before ordering.',
    massage: 'Measure access and allow enough room to recline the chair or unfold the bed.',
    laundry: 'Measure your laundry space, including room for the door, plumbing and ventilation.',
    refrigerators: 'Measure the opening and allow for ventilation, door swing and delivery access.',
    bidets: 'Check toilet shape, mounting holes, water connection and power needs before ordering.'
  };
  const q = new URLSearchParams(location.search);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categoryUrl = id => id + '.html';
  const modelUrl = id => 'product-range-model.html?model=' + encodeURIComponent(id);
  const enquiry = (m, topic) => 'https://wa.me/601125375633?text=' + encodeURIComponent("Hi, I'd like to ask about " + topic + ' for the Coway ' + m.name.replace(/^Coway /, '') + ' (' + m.sku + '). Please confirm availability and the applicable terms.');
  const alt = (m, part) => m.name + ' — ' + part;
  const img = (file, label, attrs = '') => '<img src="' + esc(file) + '" alt="' + esc(label) + '" ' + attrs + '>';
  const filters = {
    'air-conditioners': [['X-Series', ['xseries']], ['Z-Series', ['zseries']], ['P-Series', ['pseries']], ['F-Series', ['fseries']]],
    mattresses: [['Adjustable', ['smartmattress']], ['Non-adjustable', ['elite', 'primelite', 'prime2']]],
    massage: [['Massage chairs', ['pebble', 'mine', 'massagechair', 'senno', 'sennoplus']], ['Massage beds', ['massagebed']]],
    laundry: [['Washer dryers', ['washer-dryer-12-9kg', 'washer-dryer-10-6kg']], ['Washers', ['front-load-12kg']]],
    refrigerators: [['Four-door', ['multidoor551l']], ['Two-door', ['sidebyside715l']]],
    bidets: [['Electronic', ['flowletplus']], ['Battery-powered', ['flowlet']]]
  };

  function setHeading(name, group) {
    if (group) {
      const nav = document.querySelector('#range-nav');
      nav.href = categoryUrl(group);
      nav.textContent = links[group];
    }
  }

  function renderCatalogue(data) {
    const selected = root.dataset.category;
    const name = links[selected];
    const models = data[selected];
    const options = filters[selected] ?? [];
    setHeading(name, selected);
    const [headline, intro] = heroes[selected];
    const heroModels = selected === 'air-conditioners' ? models.filter(m => m.id === 'zseries') : models.slice(0, 3);
    root.innerHTML = '<section class="collection-hero range-collection" aria-labelledby="range-title"><div class="wrap collection-hero-inner">'
      + '<div class="collection-copy"><p class="eyebrow">' + esc('THE COWAY ' + name + ' COLLECTION') + '</p>'
      + '<h1 id="range-title">' + esc(headline) + '</h1><p>' + esc(intro) + '</p>'
      + '<a class="button primary" href="#models">' + esc('Explore ' + name) + ' <span aria-hidden="true">↓</span></a>'
      + (selected === 'air-conditioners' ? '<p><a class="text-link" href="air-conditioner-guide.html">Compare room sizes and rental costs →</a></p>' : '') + '</div>'
      + '<div class="collection-visual range-hero-visual" data-hero-count="' + heroModels.length + '">'
      + heroModels.map(m => '<div class="range-hero-photo">' + img(m.photos.product, alt(m, 'product view'), 'width="500" height="500"') + '</div>').join('')
      + '</div></div></section><section class="catalogue-section wrap" id="models" aria-labelledby="range-models-title">'
        + '<h2 class="range-models-title" id="range-models-title">' + esc(name) + '</h2>'
        + (options.length ? '<div class="filters range-filters" role="group" aria-label="Filter models"><button type="button" aria-pressed="true">All models</button>'
          + options.map(([label]) => '<button type="button" aria-pressed="false">' + esc(label) + '</button>').join('') + '</div><p class="sr-only" role="status"></p>' : '')
        + '<div class="catalogue-grid">' + models.map(m => window.COWAY_CATALOGUE_CARD({
          name: m.name, format: m.sku, description: m.intro, features: m.features.map(([label]) => label),
          image: m.photos.product, detail: modelUrl(m.id), advice: enquiry(m, 'pricing and availability'),
          rental: m.catalogueRental?.[0], plan: m.catalogueRental?.[1]
        })).join('')
        + '</div></section>';
    const buttons = [...root.querySelectorAll('.range-filters button')];
    const cards = [...root.querySelectorAll('.model-card')];
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      const ids = index ? options[index - 1][1] : null;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      cards.forEach((card, i) => { card.hidden = ids !== null && !ids.includes(models[i].id); });
      const count = cards.filter(card => !card.hidden).length;
      root.querySelector('[role="status"]').textContent = count + (count === 1 ? ' model shown' : ' models shown');
    }));
    if (location.hash === '#models') document.getElementById('models').scrollIntoView();
  }

  function bindGallery() {
    const buttons = [...root.querySelectorAll('[data-range-image]')];
    const image = root.querySelector('#main-product');
    const caption = root.querySelector('#image-caption');
    const status = root.querySelector('#range-gallery-status');
    let latest = 0;
    function display(button) {
      const load = new Image();
      const seq = ++latest;
      load.onload = () => {
        if (seq !== latest) return;
        image.src = button.dataset.rangeImage;
        image.alt = button.dataset.imageAlt;
        caption.textContent = button.dataset.caption;
        status.textContent = button.dataset.caption + ' selected';
        buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      };
      load.onerror = () => {
        if (seq === latest) status.textContent = 'This photo could not load. Please choose another.';
      };
      load.src = button.dataset.rangeImage;
    }
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => display(button));
      button.addEventListener('keydown', event => {
        const shift = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!shift) return;
        event.preventDefault();
        const next = buttons[(index + shift + buttons.length) % buttons.length];
        next.focus();
        display(next);
      });
    });
  }

  function renderModel(data) {
    const id = q.get('model');
    const entry = Object.entries(data).find(([, models]) => models.some(m => m.id === id));
    if (!entry) {
      missingModel();
      root.innerHTML = '<section class="wrap section-pad"><h1>Model not found.</h1><a href="product-range.html">Browse the product range</a></section>';
      return;
    }
    const [group, models] = entry;
    const m = models.find(model => model.id === id);
    setHeading(m.name, group);
    setProductMetadata(m, '', m.intro);
    const picture = (role, label, card = false) => img(m.photos[role], alt(m, label),
      'loading="lazy" width="960" height="540"' + (card ? ' data-card-photo="cover"' : ''));
    const productLabel = m.productLabel || 'Product view';
    const gallery = [['product',productLabel],['angle',m.angleLabel || 'Gallery detail'],
      ...Object.entries(m.galleryLabels ?? {})].map(([role, label], i) =>
      '<button type="button" data-range-image="' + esc(m.photos[role]) + '" data-caption="' + esc(label)
      + '" data-image-alt="' + esc(alt(m, label)) + '" aria-label="Show ' + esc(label)
      + '" aria-pressed="' + (i === 0) + '">' + img(m.photos[role], '', 'width="96" height="96"') + '</button>').join('');
    const features = m.features.map(([label, text]) => '<article><h3>' + esc(label) + '</h3><p>' + esc(text) + '</p></article>').join('');
    const card = (title, copy, image) => '<article class="detail-card"><div><h3>' + esc(title) + '</h3><p>' + esc(copy) + '</p></div>' + image + '</article>';
    const specs = m.specs.map(([key, val]) => '<div><dt>' + esc(key) + '</dt><dd class="range-spec-value">' + esc(val) + '</dd></div>').join('');
    const price = m.price ? '<div class="price-line"><span>Rental from</span><div><strong>' + esc(m.price[0])
      + '</strong></div></div><p class="price-qualifier">' + esc(m.price[1]) + (m.price[2] ? ' Listed outright price: ' + esc(m.price[2]) + '.' : '') + '</p>'
      : '<p class="price-qualifier">Ask about current pricing, packages and availability for your chosen variant.</p>';
    const related = models.filter(item => item.id !== m.id).map(item => '<a href="' + modelUrl(item.id) + '">' + esc(item.name) + '</a>').join('');
    root.innerHTML = '<div class="breadcrumb wrap"><a href="./#coway-category-showcase">Products</a><span aria-hidden="true">/</span><a href="' + categoryUrl(group) + '">' + esc(links[group]) + '</a></div>'
      + '<section id="overview" class="product-hero wrap" aria-labelledby="product-title"><div class="product-heading"><p class="eyebrow">' + esc(links[group])
      + '</p><h1 id="product-title">' + esc(m.name) + '<span class="title-dot">.</span></h1><p class="model range-sku">' + esc(m.sku) + '</p></div>'
      + '<div class="gallery"><div class="gallery-stage">' + img(m.photos.product, alt(m, productLabel), 'id="main-product" width="960" height="720" fetchpriority="high"')
      + '<span class="image-caption" id="image-caption">' + esc(productLabel) + '</span></div><div class="gallery-thumbs" role="group" aria-label="Product photos">' + gallery
      + '</div><p class="sr-only" id="range-gallery-status" aria-live="polite"></p></div>'
      + '<div class="product-summary"><p class="hero-line">' + esc(m.intro) + '</p>' + price + '<a id="primary-enquiry" class="button primary" href="'
      + esc(enquiry(m, 'pricing and availability')) + '">Check pricing and availability <span aria-hidden="true">↗</span></a></div></section>'
      + '<nav class="product-nav" aria-label="On this page"><div class="wrap"><span>' + esc(m.name)
      + '</span><div><a href="#features">Features</a><a href="#specifications">Specifications</a><a href="#questions">Questions</a></div></div></nav>'
      + '<section id="features" class="features section-pad"><div class="wrap"><header class="section-heading"><p class="eyebrow">THE EVERYDAY DETAILS</p><h2>Get to know ' + esc(m.name)
      + '.</h2></header><div class="benefit-grid">' + features + '</div>'
      + '<div class="feature-story"><div class="air-feature-image">' + picture('story', 'Coway feature image')
      + '</div><div class="story-copy"><p class="eyebrow">DESIGNED AROUND YOUR ROUTINE</p><h2>' + esc(m.features[0][0])
      + '.</h2><p>' + esc(m.features[0][1]) + '</p><a class="text-link" href="#specifications">See the specifications ↓</a></div></div>'
      + '<div class="detail-grid air-detail-grid">' + card(m.features[1][0], m.features[1][1], picture('performance', 'Coway product feature detail', true))
      + card('Made for the right space.', m.roomAdvice || fit[group], picture('room', 'Coway product and room detail', true)) + '</div></div></section>'
      + '<section id="specifications" class="spec-section section-pad"><div class="wrap spec-layout"><header class="section-heading"><p class="eyebrow">AT A GLANCE</p><h2>Know what you’re bringing home.</h2><p>Specifications are those listed by Coway Malaysia. Check the variant and installation requirements before ordering.</p></header>'
      + '<div class="spec-sheet air-specs"><section class="air-spec-group"><h3>Model and specifications</h3><dl>' + specs
      + '</dl>' + (m.note ? '<p class="spec-note">' + esc(m.note) + '</p>' : '') + '</section></div></div></section>'
      + '<section id="questions" class="faq-section section-pad"><div class="wrap faq-layout"><header class="section-heading"><h2>Good questions.</h2></header>'
      + '<div class="faq-list">' + (m.questions || []).map(([question, answer]) => '<details><summary>' + esc(question) + '</summary><p>' + esc(answer) + '</p></details>').join('')
      + (m.questions ? '<a class="text-link" href="air-conditioner-guide.html">Compare room sizes and rental costs →</a>' : '')
      + '<details><summary>Which variant should I choose?</summary><p>Check the specification rows above, then ask your agent to confirm fit, options and installation for your address.</p></details>'
      + '<details><summary>Can I use a voucher on this model?</summary><p>Ask about the current offer. Your agent must confirm eligible variants, duration, availability and whether promotions can be combined.</p></details></div></div></section>'
      + '<section class="closing wrap"><div><p class="eyebrow">YOUR HOME. YOUR QUESTIONS.</p><h2>Let’s find your fit.</h2></div><a class="button primary" href="' + esc(enquiry(m, 'product options')) + '">Ask about this model ↗</a></section>'
      + (related ? '<section class="wrap section-pad"><h2>Other models in ' + esc(links[group]) + '</h2><nav class="range-categories" aria-label="Other models">' + related + '</nav></section>' : '')
      + '<section id="offers" class="offers-section wrap" aria-label="Promotion vouchers" aria-busy="true"><p>Loading promotion enquiries…</p></section>';
    root.dispatchEvent(new CustomEvent('product:offers-ready', {bubbles: true, detail: {name: m.name.replace(/^Coway /, ''), sku: m.sku}}));
    bindGallery();
    const hash = location.hash.slice(1);
    if (['overview','features','specifications','questions'].includes(hash)) document.getElementById(hash).scrollIntoView();
  }

  if (root.dataset.range === 'catalogue' && !Object.hasOwn(links, root.dataset.category)) {
    const legacy = q.get('category');
    location.replace(Object.hasOwn(links, legacy) ? categoryUrl(legacy) + location.hash : './#coway-category-showcase');
    return;
  }
  fetch('product-range.json?v=5').then(r => {
    if (!r.ok) throw Error('Unavailable');
    return r.json();
  }).then(data => root.dataset.range === 'detail' ? renderModel(data) : renderCatalogue(data))
    .catch(() => { root.innerHTML = '<p class="wrap" role="alert">Could not load the product range. Please reload or <a href="./">return home</a>.</p>'; })
    .finally(() => root.setAttribute('aria-busy', 'false'));
})();
