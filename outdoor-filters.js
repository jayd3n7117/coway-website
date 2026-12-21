'use strict';
(() => {
  document.querySelector('#outdoor-model-card').innerHTML = window.COWAY_CATALOGUE_CARD({
    name: 'Outdoor Filter', format: 'Point-of-entry filter · POE-23A',
    description: 'Filter the household supply at your main water entry point.',
    features: ['0.01 µm PVDF membrane', '3,200–3,300 L/h at 60 psi', 'Wall-mounted or floor-standing'],
    image: 'assets/outdoor-filters/product.png', detail: '#overview', offers: '#offers',
    advice: 'https://wa.me/601125375633?text=Hi%2C%20I%27d%20like%20advice%20on%20the%20Coway%20Outdoor%20Filter%20POE-23A.',
    rental: 60, plan: 'Coway-listed 7-year rental'
  });
  const gallery = document.querySelector('.gallery-thumbs');
  const photos = [...gallery.querySelectorAll('[data-outdoor-image]')];
  const main = document.querySelector('#main-product');
  const caption = document.querySelector('#image-caption');
  const status = document.querySelector('#gallery-status');
  let pending = 0;
  const select = button => {
    const sequence = ++pending;
    const next = new Image();
    next.onload = () => {
      if (sequence !== pending) return;
      main.src = button.dataset.outdoorImage;
      main.alt = button.dataset.alt;
      caption.textContent = button.dataset.caption;
      photos.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      status.textContent = button.dataset.caption + ' selected';
    };
    next.onerror = () => {
      if (sequence === pending) status.textContent = 'This photo could not load. Please choose another.';
    };
    next.src = button.dataset.outdoorImage;
  };
  photos.forEach(button => button.addEventListener('click', () => select(button)));
  gallery.hidden = false;

  const plan = document.querySelector('#outdoor-plans');
  const enquiry = document.querySelector('#primary-enquiry');
  const price = document.querySelector('#price-value');
  const prefix = document.querySelector('#price-prefix');
  const suffix = document.querySelector('#price-suffix');
  const qualifier = document.querySelector('#price-qualifier');
  plan.addEventListener('change', event => {
    const rental = event.target.value === 'rental';
    prefix.textContent = rental ? 'Rental from' : 'Outright purchase';
    price.textContent = rental ? 'RM60' : 'RM3,500';
    suffix.textContent = rental ? '/ month*' : '*';
    qualifier.textContent = rental
      ? '*Coway Malaysia’s listed starting rate for a 7-year rental. Confirm current rates, terms and availability.'
      : '*Coway Malaysia’s listed outright price. Confirm current pricing and included service.';
    enquiry.href = 'https://wa.me/601125375633?text=' + encodeURIComponent("Hi, I’d like to ask about " + (rental ? 'monthly rental' : 'outright purchase') + ' and installation for the Coway Outdoor Filter POE-23A.');
  });
  plan.hidden = false;
})();
