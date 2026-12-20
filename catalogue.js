'use strict';
(() => {
  // Preserve the approved light product-page appearance by default.
  document.body.dataset.theme = 'light';
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', event => {
    const dark = document.body.dataset.theme !== 'dark';
    document.body.dataset.theme = dark ? 'dark' : 'light';
    event.currentTarget.textContent = dark ? 'Switch to light view' : 'Switch to dark view';
  });
  const grid = document.querySelector('#catalogue-grid');
  const overview = document.querySelector('#model-overview');
  const count = document.querySelector('#result-count');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Set();
  let catalogue = [];
  let observer;
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const whatsapp = (name, intent = 'advice') => 'https://wa.me/601125375633?text=' + encodeURIComponent(`Hi, I'd like ${intent} for Coway ${name}.`);
  const formatName = item => item.format === 'floor' ? 'Floor standing' : 'Tabletop';
  const price = item => `<div class="model-price promo-price">
    <p class="promo-label">Anniversary promotion</p>
    <div class="price-comparison">
      <span class="regular-price"><small>Was</small><del>RM${item.price}</del><small>/month*</small></span>
      <span class="promo-current"><small>Promo</small><strong>RM20</strong><span>/month*</span></span>
    </div>
  </div><p class="model-terms">*Limited-time promotion. Eligibility, promotion period and the monthly rental after the promotion must be confirmed.</p>`;
  const features = item => `<ul class="model-features"><li>${escapeHTML(item.temperature)}</li>${item.features.map(feature => `<li>${escapeHTML(feature)}</li>`).join('')}</ul>`;
  const modelDetails = id => window.COWAY_MODEL_DETAILS?.[id];
  const benefitCards = detail => detail.benefits.map(benefit => `<article data-reveal><span class="benefit-symbol">${escapeHTML(benefit.label)}</span><h3>${escapeHTML(benefit.title)}</h3><p>${escapeHTML(benefit.text)}</p></article>`).join('');
  const capacityRows = detail => [
    ...detail.capacities.map(([label, value]) => [`${label} capacity`, value]),
    ...(detail.dispensingSpecs ?? [])
  ].map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join('');
  function capacityNote(capacities, overrides) {
    const values = {...Object.fromEntries(capacities), ...overrides};
    return ['Hot', 'Cold', 'Ambient', 'Ice']
      .filter(label => values[label])
      .map(label => `${label === 'Ice' ? 'Ice capacity' : label}: ${values[label]}`)
      .join(' · ');
  }
  const galleryImages = (item, detail) => detail.gallery?.length ? detail.gallery : [{src:item.image,caption:'Product view',alt:`${item.name} water purifier product view`}];
  const cardPhotoAttribute = image => {
    if (!image) return '';
    if (image.focus === 'bottom') return ' data-card-photo="bottom"';
    if (image.focus === 'upper') return ' data-card-photo="upper"';
    return image.fit === 'cover' ? ' data-card-photo="cover"' : ' data-card-photo';
  };
  const galleryButtons = images => images.map((image, index) => `<button type="button" data-gallery="${escapeHTML(image.src)}" data-caption="${escapeHTML(image.caption)}" data-alt="${escapeHTML(image.alt)}" aria-label="Show ${escapeHTML(image.caption.toLowerCase())}" aria-pressed="${index === 0}"><img src="${escapeHTML(image.src)}" width="100" height="100" alt="${escapeHTML(image.caption)} thumbnail"></button>`).join('');
  function scrollToModelHash() {
    if (!['#offers','#features','#specifications','#questions'].includes(location.hash)) return;
    requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({block:'start'}));
  }

  function placeModelOffers(item) {
    const offers = document.querySelector('#offers');
    const productNav = overview.querySelector('.product-nav');
    if (!offers || !productNav) return;
    productNav.insertAdjacentElement('afterend', offers);
    offers.dataset.model = `Coway ${item.name} (${item.sku})`;
  }

  function bindModelGallery() {
    const image = document.querySelector('#main-product');
    const status = document.querySelector('#gallery-status');
    const caption = document.querySelector('#image-caption');
    const buttons = [...document.querySelectorAll('[data-gallery]')];
    if (!image || !status || !caption || !buttons.length) return;
    let request = 0;
    const select = button => {
      const activeRequest = ++request;
      const next = new Image();
      status.textContent = `Loading ${button.dataset.caption.toLowerCase()}`;
      next.onload = () => {
        if (activeRequest !== request) return;
        image.getAnimations().forEach(animation => animation.cancel());
        image.src = button.dataset.gallery;
        image.alt = button.dataset.alt;
        caption.textContent = button.dataset.caption;
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        status.textContent = `${button.dataset.caption} selected`;
        if (!motion.matches && image.animate) image.animate([{opacity:.35,transform:'scale(.98)'},{opacity:1,transform:'scale(1)'}], {duration:240,easing:'ease-out'});
      };
      next.onerror = () => {if (activeRequest === request) status.textContent = 'That image could not load. Please choose another view.';};
      next.src = button.dataset.gallery;
    };
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => select(button));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
        buttons[nextIndex].focus();
        select(buttons[nextIndex]);
      });
    });
  }

  function bindModelPlans(item) {
    const priceLine = document.querySelector('.price-line');
    const prefix = document.querySelector('#price-prefix');
    const value = document.querySelector('#price-value');
    const suffix = document.querySelector('#price-suffix');
    const qualifier = document.querySelector('#price-qualifier');
    const enquiry = document.querySelector('#primary-enquiry');
    const label = document.querySelector('#enquiry-label');
    document.querySelectorAll('input[name="plan"]').forEach(input => input.addEventListener('change', () => {
      const rental = input.value === 'rental';
      priceLine.dataset.plan = input.value;
      prefix.textContent = rental ? 'Rental from' : 'Outright purchase';
      value.textContent = rental ? `RM${item.price}` : 'Get purchase details';
      suffix.textContent = rental ? '/ month*' : '';
      qualifier.textContent = rental ? `*Starting price based on a ${item.terms}` : 'Ask about purchase pricing and available packages.';
      label.textContent = rental ? 'Check current promotion' : 'Get purchase details';
      enquiry.href = whatsapp(item.name, `${rental ? 'current monthly rental price, contract and service coverage' : 'outright purchase details and available packages'}`);
    }));
  }

  function reveal() {
    if (!('IntersectionObserver' in window)) return;
    if (!observer) observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        observer.unobserve(element);
        element.dataset.revealed = 'true';
        if (motion.matches || !element.animate) return;
        const animation = element.animate([{opacity:.2,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}], {duration:360,easing:'cubic-bezier(.2,.7,.2,1)'});
        animations.add(animation);
        animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      });
    }, {threshold:.08});
    document.querySelectorAll('[data-reveal]:not([data-revealed])').forEach(element => observer.observe(element));
  }
  motion.addEventListener('change', event => {if (event.matches) {animations.forEach(animation => animation.cancel());animations.clear();}});
  window.addEventListener('pagehide', () => {observer?.disconnect();animations.forEach(animation => animation.cancel());});
  window.addEventListener('pageshow', reveal);

  function currentFilter() {
    const filter = new URL(location.href).searchParams.get('filter') || 'all';
    return ['all','tabletop','floor','ice'].includes(filter) ? filter : 'all';
  }
  function applyFilter(filter, push = false) {
    if (push) {
      const url = new URL(location.href);
      filter === 'all' ? url.searchParams.delete('filter') : url.searchParams.set('filter', filter);
      history.pushState({}, '', url);
    }
    let visible = 0;
    catalogue.forEach(item => {
      const show = filter === 'all' || item.format === filter || (filter === 'ice' && item.ice);
      document.getElementById(`card-${item.id}`).hidden = !show;
      if (show) visible++;
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = `${visible} ${visible === 1 ? 'model' : 'models'}`;
    reveal();
  }
  function imageFallbacks() {
    document.querySelectorAll('.model-media img,.gallery-stage img,.story-image img,.detail-card img').forEach(img => img.addEventListener('error', () => {
      const note = document.createElement('p');
      note.textContent = `${img.alt} image unavailable. Product details are below.`;
      img.replaceWith(note);
    }, {once:true}));
  }
  function renderCatalogue() {
    grid.innerHTML = catalogue.map(item => `<article id="card-${item.id}" class="model-card" data-format="${item.format}" data-new="${item.isNew === true}" data-reveal>
      <a class="model-media" href="${item.detail}" aria-label="View ${escapeHTML(item.name)} details">${item.isNew ? '<span class="new-ribbon">New</span>' : ''}<img src="${item.image}" alt="${escapeHTML(item.name)} water purifier" width="500" height="600" loading="lazy"></a>
      <div class="model-body"><p class="model-format">${formatName(item)}${item.ice ? ' with ice maker' : ''}</p><h3>${escapeHTML(item.name)}</h3><p class="model-description">${escapeHTML(item.description)}</p>${features(item)}${price(item)}
      <div class="model-actions"><a class="button primary" href="${item.detail}" aria-label="View ${escapeHTML(item.name)} details">View details <span aria-hidden="true">↗</span></a><a class="advice-link" href="${whatsapp(item.name)}" aria-label="Get advice on ${escapeHTML(item.name)}">Get advice</a></div><a class="model-offers-link" href="${item.detail}#offers" aria-label="View 2 offers for ${escapeHTML(item.name)}">View 2 offers</a></div></article>`).join('');
    grid.setAttribute('aria-busy','false');
    applyFilter(currentFilter());
    imageFallbacks();
  }
  function renderModel() {
    const id = new URL(location.href).searchParams.get('model');
    const item = catalogue.find(model => model.id === id);
    if (!item) {
      overview.innerHTML = '<div class="empty-state wrap"><h1>Model not found.</h1><p>Choose a water purifier from the collection.</p><a class="button primary" href="water-purifiers.html#models">Explore models</a></div>';
      overview.setAttribute('aria-busy','false');
      return;
    }
    const detail = modelDetails(item.id);
    if (!detail) {
      overview.innerHTML = '<div class="load-error wrap" role="alert"><h2>Product details are unavailable.</h2><p>Please return to the collection or ask us for help.</p><a class="button primary" href="water-purifiers.html#models">Browse all water purifiers</a></div>';
      overview.setAttribute('aria-busy','false');
      return;
    }
    const images = galleryImages(item, detail);
    const firstImage = images[0];
    const storyImage = detail.storyImage ?? {src:item.image,alt:`${item.name} product view`};
    const storyRatio = storyImage.ratio ? ` style="--story-photo-ratio:${storyImage.ratio.map(Number).join('/')}"` : '';
    const storyPhotoClass = storyImage.fit === 'contain' ? ' feature-story--photo feature-story--contain' : storyImage.fit === 'cover' ? ' feature-story--photo' : '';
    const capacityImage = detail.cardImages?.[0] ?? {src:item.image,alt:`${item.name} capacity overview`};
    const placementImage = detail.cardImages?.[1] ?? {src:item.image,alt:`${item.name} shown for placement planning`};
    const modelLabel = `${item.sku} · ${detail.colours}`;
    const tankNote = capacityNote(detail.capacities, detail.capacityNoteOverrides);
    const format = item.format === 'floor' ? 'FLOOR-STANDING WATER PURIFIER' : 'TABLETOP WATER PURIFIER';
    document.title = `${item.name} | Coway Sales`;
    document.querySelector('.header-contact').href = whatsapp(item.name);
    overview.innerHTML = `<div class="breadcrumb wrap"><a href="./#coway-category-showcase">Products</a><span aria-hidden="true">/</span><a href="water-purifiers.html#models">Water purifiers</a><span aria-hidden="true">/</span><span>${escapeHTML(item.name)}</span></div>
      <section id="overview" class="product-hero wrap" aria-labelledby="product-title">
        <div class="product-heading"><p class="eyebrow">${format}</p><h1 id="product-title">${escapeHTML(item.name)}<span class="title-dot">.</span></h1><p class="model">${escapeHTML(modelLabel)}</p>${tankNote ? `<p class="model model-capacity-note">${escapeHTML(tankNote)}</p>` : ''}</div>
        <div class="gallery"><div class="gallery-stage"><img id="main-product" src="${escapeHTML(firstImage.src)}" width="1600" height="1600" alt="${escapeHTML(firstImage.alt)}" fetchpriority="high"><span class="image-caption" id="image-caption">${escapeHTML(firstImage.caption)}</span></div><div class="gallery-thumbs" role="group" aria-label="Choose a product image">${galleryButtons(images)}</div><p class="sr-only" id="gallery-status" aria-live="polite">${escapeHTML(firstImage.caption)} selected</p></div>
        <div class="product-summary"><p class="hero-line">${escapeHTML(item.description)}<br><strong>${escapeHTML(detail.headline)}</strong></p><div class="feature-chips"><span>${escapeHTML(item.temperature)}</span></div>
          <div class="price-line" data-plan="rental"><span id="price-prefix">Rental from</span><div><strong id="price-value">RM${item.price}</strong><span id="price-suffix">/ month*</span></div></div><p class="price-qualifier" id="price-qualifier">*Starting price based on a ${escapeHTML(item.terms)}</p>
          <fieldset class="plans"><legend>Choose how to make it yours</legend><label class="plan-card"><input type="radio" name="plan" value="rental" checked><span><strong>Monthly rental</strong><small>Explore available rental plans</small></span><strong class="plan-price">From RM${item.price}<small>/month*</small></strong></label><label class="plan-card"><input type="radio" name="plan" value="purchase"><span><strong>Outright purchase</strong><small>One-time payment</small></span><strong class="plan-price">Get purchase details</strong></label></fieldset>
          <a id="primary-enquiry" class="button primary" href="${whatsapp(item.name,'current monthly rental price, contract and service coverage')}"><span id="enquiry-label">Check current promotion</span> <span aria-hidden="true">↗</span></a><p class="cta-caption">Ask us about ${escapeHTML(item.name)} on WhatsApp.</p><ul class="service-notes"><li>Confirm installation availability for your address.</li><li>Confirm service and warranty coverage for your plan.</li></ul><details class="price-terms"><summary>Rental plans &amp; terms</summary><p>Starting rental prices include SST and may change. The displayed rate is based on a ${escapeHTML(item.terms)} Early termination charges may apply. Final offer, availability, installation and service coverage must be confirmed with your agent.</p></details>
        </div>
      </section>
      <nav class="product-nav" aria-label="On this page"><div class="wrap"><span>${escapeHTML(item.name)}</span><div><a href="#features">Features</a><a href="#specifications">Specifications</a><a href="#questions">Questions</a></div></div></nav>
      <section id="features" class="features section-pad"><div class="wrap"><header class="section-heading" data-reveal><p class="eyebrow">THE EVERYDAY DETAILS</p><h2>What makes ${escapeHTML(item.name)}<br>easier to live with.</h2><p>${escapeHTML(detail.intro)}</p></header><div class="benefit-grid">${benefitCards(detail)}</div>
        <div class="feature-story${storyPhotoClass}${storyImage.focus === 'left' ? ' feature-story--focus-left' : ''}"${storyRatio} data-reveal><div class="story-image"><img src="${escapeHTML(storyImage.src)}" width="960" height="720" loading="eager" fetchpriority="low" alt="${escapeHTML(storyImage.alt)}"></div><div class="story-copy"><p class="eyebrow">DESIGNED AROUND YOUR ROUTINE</p><h2>${escapeHTML(detail.headline)}</h2><p>${escapeHTML(detail.intro)}</p><a class="text-link" href="#specifications">See the specifications <span aria-hidden="true">↓</span></a></div></div>
        <div class="detail-grid"><article class="detail-card" data-reveal><div><h3>${escapeHTML(detail.total)} at a glance.</h3><p>${escapeHTML(detail.capacities.map(capacity => `${capacity[0]} ${capacity[1]}`).join(' · '))}</p></div><img${cardPhotoAttribute(detail.cardImages?.[0])} src="${escapeHTML(capacityImage.src)}" width="960" height="720" loading="lazy" alt="${escapeHTML(capacityImage.alt)}"></article><article class="detail-card" data-reveal><div><h3>Made for the right space.</h3><p>${escapeHTML(detail.fit)}</p></div><img${cardPhotoAttribute(detail.cardImages?.[1])} src="${escapeHTML(placementImage.src)}" width="960" height="720" loading="lazy" alt="${escapeHTML(placementImage.alt)}"></article></div>
      </div></section>
      <section id="specifications" class="spec-section section-pad"><div class="wrap spec-layout"><header class="section-heading" data-reveal><p class="eyebrow">AT A GLANCE</p><h2>Know what<br>you're bringing home.</h2><p>The essentials, clearly laid out.</p></header><div class="spec-sheet" data-reveal><h3>Specifications</h3><dl><div><dt>Model</dt><dd>${escapeHTML(item.name)} · ${escapeHTML(item.sku)}</dd></div><div><dt>Colour</dt><dd>${escapeHTML(detail.colours)}</dd></div><div><dt>Dimensions (W × D × H)</dt><dd>${escapeHTML(item.dimensions)}</dd></div>${capacityRows(detail)}<div><dt>Net weight</dt><dd>${escapeHTML(item.weight)}</dd></div></dl><p class="spec-note">Check placement, access and installation requirements with your agent before ordering.</p></div></div></section>
      <section id="questions" class="faq-section section-pad"><div class="wrap faq-layout"><header class="section-heading" data-reveal><p class="eyebrow">A LITTLE MORE CLARITY</p><h2>Good questions.</h2><p>Let's get the details right before you decide.</p></header><div class="faq-list" data-reveal><details><summary>What does the starting rental price mean?</summary><p>The displayed RM${item.price}/month rate is a starting rate for the stated plan, not a promise that every plan costs the same. Ask us to confirm the latest offer and complete contract terms.</p></details><details><summary>Is servicing included?</summary><p>Servicing and warranty depend on the selected package. We will confirm the schedule, coverage and any applicable fees before you sign up.</p></details><details><summary>Will ${escapeHTML(item.name)} suit my space?</summary><p>${escapeHTML(detail.question)} Share a photo and approximate measurements of the intended location so we can help check the setup.</p></details>${(detail.extraFaqs ?? []).map(({question, answer}) => `<details><summary>${escapeHTML(question)}</summary><p>${escapeHTML(answer)}</p></details>`).join('')}</div></div></section>
      <section class="closing wrap" data-reveal><div><p class="eyebrow">YOUR HOME. YOUR QUESTIONS.</p><h2>Let's find your fit.</h2><p>Talk through ${escapeHTML(item.name)} with a Coway sales agent.</p></div><a class="button primary" href="${whatsapp(item.name,'help deciding whether this model suits my home')}">Ask about ${escapeHTML(item.name)} <span aria-hidden="true">↗</span></a></section>`;
    overview.setAttribute('aria-busy','false');
    placeModelOffers(item);
    bindModelGallery(item, detail);
    bindModelPlans(item);
    imageFallbacks();
    reveal();
    scrollToModelHash();
  }
  async function load() {
    const target = grid || overview;
    try {
      target.setAttribute('aria-busy','true');
      const response = await fetch('catalogue.json');
      if (!response.ok) throw new Error('Catalogue unavailable');
      catalogue = await response.json();
      grid ? renderCatalogue() : renderModel();
    } catch {
      target.setAttribute('aria-busy','false');
      target.innerHTML = '<div class="load-error" role="alert"><h2>We could not load the models.</h2><p>Please try again, or get advice through WhatsApp.</p><button type="button" id="retry-catalogue">Try again</button> <a class="advice-link" href="https://wa.me/601125375633">Get advice</a></div>';
      if (count) count.textContent = 'Collection unavailable';
      document.querySelector('#retry-catalogue').addEventListener('click', load);
    }
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {if (catalogue.length) applyFilter(button.dataset.filter, true);}));
  window.addEventListener('popstate', () => {if (grid && catalogue.length) applyFilter(currentFilter());});
  window.addEventListener('hashchange', scrollToModelHash);
  reveal();
  load();
})();
