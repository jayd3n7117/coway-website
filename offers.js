'use strict';
(() => {
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const enquiry = (model, offer) => 'https://wa.me/601125375633?text=' + encodeURIComponent(`Hi, I'd like to redeem the ${offer} for ${model}. Please confirm eligibility, current availability and the full promotion terms.`);

  function render(model, section) {
    section.innerHTML = `<div class="offers-heading"><p class="offer-kicker">A LITTLE MORE TO LOOK FORWARD TO</p><h2>Good choices. Extra savings.</h2><p>Found your fit? Ask us about these two promotions.</p></div>
      <div class="voucher-grid">
        <article class="voucher voucher-anniversary">
          <div class="voucher-poster" role="img" aria-label="Coway Extraordinary Savings poster: all products RM20 per month, limited-time promotion, with the product range and Mix and Match badge"></div>
          <div class="voucher-main"><p class="voucher-label">Anniversary promotion</p><h3><span class="voucher-currency">RM</span>20<span class="voucher-unit">/ month*</span></h3><p>A special anniversary offer for your next Coway product.</p></div>
          <div class="voucher-redeem"><p>Confirm eligible models, promotion duration and the monthly rental after the promotion.</p><a class="button primary advice-cta" href="${enquiry(model,'RM20/month Anniversary promotion')}">Redeem via WhatsApp</a></div>
        </article>
        <article class="voucher voucher-bundle">
          <div class="voucher-poster" role="img" aria-label="Coway Mix and Match poster: choose 2 items and ask about an extra 10% discount, showing the product range and Mix and Match badge"></div>
          <div class="voucher-main"><p class="voucher-label">Mix &amp; Match</p><h3><span class="voucher-currency">Extra</span>10%<span class="voucher-unit">off*</span></h3><p>Choose 2 items and ask about an additional discount.</p></div>
          <div class="voucher-redeem"><p>For eligible two-item combinations. Confirm which items and charges qualify for the discount.</p><a class="button primary advice-cta" href="${enquiry(model,'Mix & Match: 2 items with an additional 10% discount')}">Redeem via WhatsApp</a></div>
        </article>
      </div>
      <p class="voucher-fineprint"><strong>Promotions may change from time to time.</strong> Please contact us on WhatsApp for the latest offers, prices, availability and applicable terms before ordering.</p>
      <p class="voucher-fineprint">*Promotion enquiries for ${safe(model)}. Availability and eligibility must be confirmed by your agent. We will also confirm whether the offers can be combined. Sending an enquiry does not reserve or apply a discount.</p>`;
    section.removeAttribute('aria-busy');
    if (location.hash === '#offers') requestAnimationFrame(() => section.scrollIntoView({behavior:'instant',block:'start'}));
  }

  document.addEventListener('product:offers-ready', event => {
    const section = event.target.querySelector('#offers');
    const item = event.detail;
    if (section && item) render(`Coway ${item.name} (${item.sku})`, section);
  });

  async function init(section) {
    const modelId = new URL(location.href).searchParams.get('model');
    let model = section.dataset.model || 'Coway water purifiers';
    if (modelId) {
      try {
        const response = await fetch('catalogue.json');
        if (!response.ok) throw new Error('Unavailable');
        const models = await response.json();
        const item = models.find(item => item.id === modelId);
        if (!item) {section.hidden = true; return;}
        model = `Coway ${item.name} (${item.sku})`;
      } catch {
        section.innerHTML = '<p>Ask your agent about available promotions.</p><a class="button primary advice-cta" href="https://wa.me/601125375633?text=Hi%2C%20please%20help%20me%20check%20the%20current%20product%20promotions.">Redeem via WhatsApp</a>';
        section.removeAttribute('aria-busy');
        return;
      }
    }
    render(model, section);
  }
  const staticSection = document.querySelector('#offers');
  if (staticSection) init(staticSection);
})();
