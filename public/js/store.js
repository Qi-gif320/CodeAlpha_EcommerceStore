const Store = (function () {
  const CART_KEY = 'cart';
  const WISH_KEY = 'wishlist';
  const cache = {}; // fetched products, id se

  const HEART =
    '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';

  function read(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v === null || v === undefined ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  const esc = (s) =>
    String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));

  const money = (n) => '$' + (Number.isInteger(Number(n)) ? Number(n) : Number(n).toFixed(2));
  const unitPrice = (p) => (p.discountPrice && p.discountPrice < p.price ? p.discountPrice : p.price);

  /* ---------- Cart ---------- */
  function getCart() { return read(CART_KEY, []); }
  function saveCart(cart) { write(CART_KEY, cart); updateBadges(); }
  function cartCount() { return getCart().reduce((sum, i) => sum + i.qty, 0); }

  function addToCart(product, size, color, qty) {
    qty = qty || 1;
    const cart = getCart();
    const line = cart.find((i) => i._id === product._id && i.size === size && i.color === color);
    if (line) {
      line.qty += qty;
    } else {
      cart.push({
        _id: product._id,
        name: product.name,
        price: unitPrice(product),
        image: (product.images || [])[0] || '',
        size, color, qty,
      });
    }
    saveCart(cart);
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() { return read(WISH_KEY, []); }
  function isWished(id) { return getWishlist().includes(id); }
  function toggleWishlist(id) {
    let list = getWishlist();
    const on = !list.includes(id);
    list = on ? list.concat(id) : list.filter((x) => x !== id);
    write(WISH_KEY, list);
    updateBadges();
    return on;
  }

  /* ---------- Badges ---------- */
  function setBadge(selector, n) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = n;
      el.style.display = n > 0 ? 'grid' : 'none';
    });
  }
  function updateBadges() {
    setBadge('[data-cart-count]', cartCount());
    setBadge('[data-wish-count]', getWishlist().length);
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(message) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- API ---------- */
  async function fetchProducts(params) {
    const clean = Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== '');
    const qs = new URLSearchParams(clean).toString();
    const res = await fetch('/api/products' + (qs ? '?' + qs : ''));
    if (!res.ok) throw new Error('Could not load products');
    const list = await res.json();
    list.forEach((p) => { cache[p._id] = p; });
    return list;
  }
  async function fetchProduct(id) {
    const res = await fetch('/api/products/' + encodeURIComponent(id));
    if (!res.ok) throw new Error('Product not found');
    const p = await res.json();
    cache[p._id] = p;
    return p;
  }

  /* ---------- Product card ---------- */
  function stars(rating) {
    const full = Math.round(rating || 0);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  function productCard(p) {
    cache[p._id] = p;
    const imgs = p.images || [];
    const main = imgs[0] || '';
    const hover = imgs[1] || imgs[0] || '';
    const onSale = p.discountPrice && p.discountPrice < p.price;
    const pct = onSale ? Math.round((1 - p.discountPrice / p.price) * 100) : 0;
    const badge = onSale
      ? `<span class="pc-badge">-${pct}%</span>`
      : p.isNewArrival ? '<span class="pc-badge">New</span>' : '';
    const price = onSale
      ? `<span class="sale">${money(p.discountPrice)}</span><span class="old">${money(p.price)}</span>`
      : money(p.price);
    const soldOut = p.stock <= 0;
    const link = 'product.html?id=' + encodeURIComponent(p._id);

    return `
      <article class="product-card">
        <div class="pc-media">
          ${badge}
          <button class="pc-wish ${isWished(p._id) ? 'active' : ''}" data-wish="${esc(p._id)}" aria-label="Add to wishlist">${HEART}</button>
          <a href="${link}" aria-label="${esc(p.name)}">
            <img class="img-main" src="${esc(main)}" alt="${esc(p.name)}" loading="lazy" />
            <img class="img-hover" src="${esc(hover)}" alt="" loading="lazy" />
          </a>
          <button class="pc-add" data-add="${esc(p._id)}" ${soldOut ? 'disabled' : ''}>${soldOut ? 'Sold out' : 'Add to bag'}</button>
        </div>
        <div class="pc-info">
          <a class="pc-name" href="${link}">${esc(p.name)}</a>
          <div class="pc-price">${price}</div>
          <div class="pc-rating"><span class="stars">${stars(p.rating)}</span>(${p.numReviews || 0})</div>
        </div>
      </article>`;
  }

  /* ---------- Clicks (wishlist heart, quick add) ---------- */
  document.addEventListener('click', (e) => {
    const wish = e.target.closest('[data-wish]');
    if (wish) {
      e.preventDefault();
      const id = wish.dataset.wish;
      const on = toggleWishlist(id);
      document.querySelectorAll(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle('active', on));
      toast(on ? 'Added to wishlist' : 'Removed from wishlist');
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) {
      const p = cache[add.dataset.add];
      if (!p) return;
      // Quick add: pehli size aur pehla color. Product page par apni marzi chuni ja sakti hai.
      const size = (p.sizes || [])[0] || 'One Size';
      const color = (p.colors || [])[0] || '';
      addToCart(p, size, color, 1);
      toast(`${p.name} added to bag (${size})`);
    }
  });

  document.addEventListener('DOMContentLoaded', updateBadges);

  return {
    esc, money, unitPrice, stars, toast,
    getCart, saveCart, cartCount, addToCart,
    getWishlist, isWished, toggleWishlist,
    fetchProducts, fetchProduct, productCard, updateBadges,
  };
})();