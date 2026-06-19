/* Star of the Reign Safaris — shared interactivity */
const NAV_LINKS = [
  { href: '/home.html',        label: 'Home' },
  { href: '/about.html',       label: 'About' },
  { href: '/packages.html',    label: 'Packages' },
  { href: '/specialized.html', label: 'Specialized' },
  { href: '/corporate.html',   label: 'Corporate' },
  { href: '/faq.html',         label: 'FAQ' },
  { href: '/contact.html',     label: 'Contact' },
];
function currentPath() {
  const p = location.pathname;
  if (p === '/' || p === '') return '/home.html';
  return p;
}
function renderNav() {
  const path = currentPath();
  const linkHTML = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="${path === l.href ? 'active' : ''}">${l.label}</a>`
  ).join('');
  const mobileHTML = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="${path === l.href ? 'active' : ''}">${l.label}</a>`
  ).join('');
  const nav = `
    <nav class="nav" id="siteNav">
      <a href="/home.html" class="nav-brand">Star of the <span>Reign</span></a>
      <div class="nav-links">${linkHTML}</div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
    <div class="mobile-menu" id="mobileMenu">${mobileHTML}</div>
  `;
  document.body.insertAdjacentHTML('afterbegin', nav);
  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  });
  // Scroll background
  const navEl = document.getElementById('siteNav');
  const isHomeHero = document.querySelector('.hero');
  const updateNav = () => {
    if (!isHomeHero || window.scrollY > 100) navEl.classList.add('scrolled');
    else navEl.classList.remove('scrolled');
  };
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}
function renderFooter() {
  const year = new Date().getFullYear();
  const html = `
    <footer class="footer">
      <div class="container">
        <div>
          <p style="font-family:'Playfair Display',serif;font-size:1.4rem;color:#fff;margin-bottom:0.75rem;">Star of the <em style="color:var(--ochre);">Reign</em> Safaris</p>
          <p style="max-width:32ch;font-size:0.9rem;">Bespoke East African expeditions across Kenya, Tanzania, Uganda, and Rwanda.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="/packages.html">Packages</a>
          <a href="/specialized.html">Specialized</a>
          <a href="/corporate.html">Corporate</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/about.html">About</a>
          <a href="/faq.html">FAQ</a>
          <a href="/contact.html">Contact</a>
        </div>
        <div>
          <h4>Contact</h4>
          <p style="font-size:0.9rem;">Nairobi, Kenya<br/>Kigali, Rwanda</p>
          <p style="font-size:0.9rem;margin-top:0.5rem;">expeditions@starofreign.com</p>
        </div>
      </div>
      <div class="footer-bottom">© ${year} Star of the Reign Safaris & Tours. All rights reserved.</div>
    </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
}
// FAQ accordion
function wireFaq() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      btn.classList.toggle('open');
      answer.classList.toggle('open');
    });
  });
}
// Contact form
function wireContactForm() {
  const form = document.getElementById('quoteForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Quote request:', data);
    form.outerHTML = `
      <div class="success-msg">
        <p class="mono" style="font-size:0.7rem;letter-spacing:0.3em;text-transform:uppercase;color:var(--gold);margin-bottom:1rem;">Request Received</p>
        <h2 style="font-size:2rem;margin-bottom:1rem;">Asante sana — we'll be in touch within 24 hours.</h2>
        <p>Our specialist will craft a tailored proposal for your East African journey.</p>
      </div>
    `;
  });
}
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  wireFaq();
  wireContactForm();
});

