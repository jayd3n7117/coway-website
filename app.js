(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const image = document.querySelector('#main-product');
  const buttons = [...document.querySelectorAll('[data-gallery]')];
  let imageRequest = 0;
  function selectImage(button) {
    const request = ++imageRequest;
    const next = new Image();
    document.querySelector('#gallery-status').textContent = 'Loading ' + button.dataset.caption.toLowerCase();
    next.onload = () => {
      if (request !== imageRequest) return;
      image.getAnimations().forEach(animation => animation.cancel());
      image.src = button.dataset.gallery;
      image.alt = button.dataset.alt;
      document.querySelector('#image-caption').textContent = button.dataset.caption;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelector('#gallery-status').textContent = button.dataset.caption + ' selected';
      if (!reduceMotion.matches) image.animate([{ opacity: .35, transform: 'scale(.98)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 240, easing: 'ease-out' });
    };
    next.onerror = () => {
      if (request === imageRequest) document.querySelector('#gallery-status').textContent = 'That image could not load. Please choose another view.';
    };
    next.src = button.dataset.gallery;
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectImage(button));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      selectImage(buttons[next]);
    });
  });
  document.querySelectorAll('input[name="plan"]').forEach(input => input.addEventListener('change', () => {
    const rental = input.value === 'rental';
    document.querySelector('.price-line').dataset.plan = input.value;
    document.querySelector('#price-prefix').textContent = rental ? 'Rental from' : 'Outright purchase';
    document.querySelector('#price-value').textContent = rental ? 'RM59' : 'Get purchase details';
    document.querySelector('#price-suffix').textContent = rental ? '/ month*' : '';
    document.querySelector('#price-qualifier').textContent = rental ? '*Starting price based on a 7-year rental plan. Other plans and terms available.' : 'Ask about purchase pricing and available packages.';
    document.querySelector('#enquiry-label').textContent = rental ? 'Check current promotion' : 'Get purchase details';
    document.querySelector('#primary-enquiry').href = 'https://wa.me/601125375633?text=' + encodeURIComponent("Hi, I'm interested in Neo Plus CHP-264L " + (rental ? 'monthly rental' : 'outright purchase') + '. Please confirm the current price, contract and service coverage.');
  }));
  // Content remains visible without JavaScript. Motion only enhances its entry.
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      observer.unobserve(element);
      element.dataset.revealed = 'true';
      if (!reduceMotion.matches && typeof element.animate === 'function') element.animate([
        { opacity: .2, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 400, easing: 'cubic-bezier(.2,.7,.25,1)' });
    });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('[data-reveal]').forEach(element => observer?.observe(element));
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) document.getAnimations().forEach(animation => animation.cancel());
  });
})();
