// Shared navigation enhancements; the footer remains usable without JavaScript.
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('.slider-nav, .site-header');
  const footer = document.getElementById('authorized-agent');
  if (!bar || !footer) return;

  const home = bar.classList.contains('slider-nav');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'site-menu-toggle';
  toggle.setAttribute('aria-label', 'Site menu');
  toggle.setAttribute('aria-controls', 'site-shortcuts');
  toggle.setAttribute('aria-expanded', 'false');

  const links = document.createElement('nav');
  links.id = 'site-shortcuts';
  links.setAttribute('aria-label', 'Site shortcuts');
  links.hidden = true;
  const destinations = [
    ['Home', './'],
    ['All products', './#coway-category-showcase'],
    ['Why Coway', './#coway-brand-trust'],
    ['Latest updates', './#latest-updates'],
    ['Support', '#authorized-agent']
  ];
  for (const [name, path] of destinations) {
    const item = document.createElement('a');
    item.href = home ? path.replace(/^\.\/#/, '#') : path;
    item.textContent = name;
    links.append(item);
  }
  const offer = bar.querySelector('.slider-offer, .header-contact');
  if (offer) {
    const item = document.createElement('a');
    item.textContent = offer.textContent.trim();
    item.href = offer.href;
    links.append(item);
    // Model pages update the enquiry after the catalogue is loaded.
    new MutationObserver(() => { item.href = offer.href; }).observe(offer, {attributes:true, attributeFilter:['href']});
  }
  bar.append(toggle,links);
  const picker = bar.querySelector('.product-picker');
  function showMenu(open) {
    if (open && picker) picker.open = false;
    links.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => showMenu(links.hidden));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!links.contains(event.target) && event.target !== toggle) showMenu(false);
  });
  bar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !links.hidden) {
      showMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 900px)').addEventListener('change', () => showMenu(false));
  window.addEventListener('pageshow', () => showMenu(false));

  const contact = footer.querySelector('.planner-chat');
  if (!contact) return;
  const chat = document.createElement('a');
  chat.className = 'quick-whatsapp';
  chat.setAttribute('aria-label','Chat on WhatsApp');
  chat.title = 'Chat on WhatsApp';
  chat.href = contact.href;
  chat.target = '_blank';
  chat.rel = 'noopener noreferrer';
  footer.before(chat);
  // The footer already has a dedicated chat action.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      chat.hidden = entry.isIntersecting;
    }).observe(footer);
  }
}, {once:true});
