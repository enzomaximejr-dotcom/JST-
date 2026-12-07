(function () {
  const nav = document.getElementById('nav');
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const heroImg = document.querySelector('.hero-img img');

  // Nav background + subtle hero parallax
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('solid', y > 40);
    if (heroImg && y < window.innerHeight) {
      heroImg.style.transform = 'scale(1.12) translateY(' + y * 0.06 + 'px)';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Image reveals
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((el, i) => { el.style.transitionDelay = (i % 2) * 0.12 + 's'; io.observe(el); });
  } else {
    items.forEach(el => el.classList.add('in'));
  }

  // Contact form (front-end validation)
  const form = document.getElementById('form');
  const status = form.querySelector('.status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(f => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle('bad', bad);
      if (bad) ok = false;
    });
    if (!ok) { status.textContent = 'Please complete every field with a valid email.'; return; }
    // Opens the visitor's email app; replace the address below with your own.
    const d = new FormData(form);
    const body = encodeURIComponent(d.get('msg') + '\n\n' + d.get('name') + ' (' + d.get('email') + ')');
    window.location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('JST enquiry from ' + d.get('name')) + '&body=' + body;
    status.textContent = 'Thank you. Your email app should open with your message.';
    form.reset();
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
