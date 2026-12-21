'use strict';
(() => {
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.COWAY_CATALOGUE_CARD = ({name, format, description, features, image, detail, offers, advice, rental, plan, coverage}) => {
    const n = escape(name), route = escape(detail);
    const price = rental
      ? '<span class="regular-price"><small>Listed from</small><b>RM' + escape(rental) + '</b><small>/month*</small></span>'
      : '<span class="regular-price">Ask for current rental pricing</span>';
    return '<article class="model-card"'
      + (Number.isFinite(coverage) ? ' data-coverage="' + coverage + '"' : '') + '>'
      + '<a class="model-media" href="' + route + '" aria-label="View ' + n + ' details">'
      + '<img src="' + escape(image) + '" alt="' + n + '" width="500" height="500" loading="lazy"></a>'
      + '<div class="model-body"><p class="model-format">' + escape(format) + '</p><h3>' + n + '</h3>'
      + '<p class="model-description">' + escape(description) + '</p>'
      + '<ul class="model-features">' + features.map(f => '<li>' + escape(f) + '</li>').join('') + '</ul>'
      + '<div class="model-price promo-price"><p class="promo-label">Anniversary promotion</p><div class="price-comparison">' + price
      + '<span class="promo-current"><small>Ask about</small><strong>RM20</strong><span>/month*</span></span></div></div>'
      + '<p class="model-terms">*' + (plan ? escape(plan) + '. ' : '')
      + 'Confirm eligible plans, the promotional period and the monthly rate after the offer.</p>'
      + '<div class="model-actions"><a class="button primary" href="' + route + '" aria-label="View ' + n + ' details">View details <span aria-hidden="true">↗</span></a>'
      + '<a class="advice-link" href="' + escape(advice) + '" aria-label="Get advice on ' + n + '"><img src="assets/whatsapp.svg" alt="" width="18" height="18">Get advice</a></div>'
      + '<a class="model-offers-link" href="' + escape(offers ?? detail + '#offers') + '" aria-label="View 2 offers for ' + n + '">View 2 offers</a></div></article>';
  };
})();
