(function () {
  const BRAND = 'AURELLE';

  const svg = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
  const ICON = {
    search: svg('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
    user: svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    heart: svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'),
    bag: svg('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
    menu: svg('<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>'),
    close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
    logout: svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'),
    instagram: svg('<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>'),
    facebook: svg('<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
    twitter: svg('<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>'),
  };

  const file = location.pathname.split('/').pop() || 'index.html';
  const isNew = file === 'shop.html' && new URLSearchParams(location.search).get('newArrival') === 'true';

  const links = [
    ['Home', '/index.html', file === 'index.html'],
    ['Shop', '/shop.html', file === 'shop.html' && !isNew],
    ['New Arrivals', '/shop.html?newArrival=true', isNew],
    ['Collections', '/index.html#categories', false],
    ['About', '/about.html', file === 'about.html'],
  ];

  const navHtml = links
    .map(([label, href, active]) => `<a href="${href}" class="${active ? 'active' : ''}">${label}</a>`)
    .join('');

  const headerHtml = `
    <div class="announcement">New season collection is here</div>
    <header class="site-header">
      <div class="container header-inner">
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu">${ICON.menu}</button>
        <a href="/index.html" class="logo">${BRAND}</a>
        <nav class="main-nav" id="main-nav">
          <button class="icon-btn nav-close" id="nav-close" aria-label="Close menu">${ICON.close}</button>
          ${navHtml}
        </nav>
        <div class="header-icons">
          <button class="icon-btn" id="search-toggle" aria-label="Search">${ICON.search}</button>
          <a class="icon-btn" href="/orders.html" aria-label="My orders" title="My orders">${ICON.user}</a>
          <a class="icon-btn" href="/wishlist.html" aria-label="Wishlist">${ICON.heart}<span class="badge" data-wish-count></span></a>
          <a class="icon-btn" href="/cart.html" aria-label="Shopping bag">${ICON.bag}<span class="badge" data-cart-count></span></a>
          <button class="icon-btn" id="logout-btn" aria-label="Logout" title="Logout">${ICON.logout}</button>
        </div>
      </div>
      <div class="search-panel" id="search-panel">
        <div class="container">
          <form id="search-form">
            <input type="text" id="search-input" placeholder="Search for dresses, shirts, bags..." autocomplete="off" />
            <button type="submit">Search</button>
          </form>
        </div>
      </div>
    </header>
    <div class="nav-overlay" id="nav-overlay"></div>`;

  const footerHtml = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="/index.html" class="logo">${BRAND}</a>
            <p>Timeless pieces designed for everyday elegance. Quality fabrics, clean silhouettes and a calm, considered wardrobe.</p>
            <div class="socials">
              <a href="#" aria-label="Instagram">${ICON.instagram}</a>
              <a href="#" aria-label="Facebook">${ICON.facebook}</a>
              <a href="#" aria-label="Twitter">${ICON.twitter}</a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/index.html">Home</a></li>
              <li><a href="/shop.html">Shop</a></li>
              <li><a href="/shop.html?newArrival=true">New Arrivals</a></li>
              <li><a href="/index.html#categories">Collections</a></li>
              <li><a href="/about.html">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Customer Support</h4>
            <ul>
              <li><a href="/orders.html">My Orders</a></li>
              <li><a href="/about.html#shipping">Shipping &amp; Returns</a></li>
              <li><a href="/about.html#faq">FAQs</a></li>
              <li><a href="/about.html#contact">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div class="copyright">&copy; ${new Date().getFullYear()} ${BRAND}. All rights reserved.</div>
      </div>
    </footer>`;

  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if (headerSlot) headerSlot.innerHTML = headerHtml;
  if (footerSlot) footerSlot.innerHTML = footerHtml;

  /* ---------- Mobile menu ---------- */
  const nav = document.getElementById('main-nav');
  const overlay = document.getElementById('nav-overlay');
  function setMenu(open) {
    if (!nav) return;
    nav.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
  }
  const toggle = document.getElementById('menu-toggle');
  if (toggle) toggle.addEventListener('click', () => setMenu(true));
  const closeBtn = document.getElementById('nav-close');
  if (closeBtn) closeBtn.addEventListener('click', () => setMenu(false));
  if (overlay) overlay.addEventListener('click', () => setMenu(false));
  if (nav) nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Search ---------- */
  const panel = document.getElementById('search-panel');
  const input = document.getElementById('search-input');
  const searchToggle = document.getElementById('search-toggle');
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      panel.classList.toggle('open');
      if (panel.classList.contains('open')) input.focus();
    });
  }
  const form = document.getElementById('search-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      window.location.href = '/shop.html?search=' + encodeURIComponent(q);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (panel) panel.classList.remove('open');
      setMenu(false);
    }
  });

  /* ---------- Logout ---------- */
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('user');
      location.href = '/login.html';
    });
  }

  if (window.Store) Store.updateBadges();
})();