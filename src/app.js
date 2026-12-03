// Daily Goods: a tiny shop for demonstrating PushTrack's live previews.
// Plain JavaScript, no framework and no build dependencies.

const PRODUCTS = [
  { id: 1, name: 'Stoneware mug', category: 'Kitchen', price: 450, color: '#E2643C', shape: 'mug' },
  { id: 2, name: 'Linen tea towel', category: 'Kitchen', price: 320, color: '#7BA05B', shape: 'towel' },
  { id: 3, name: 'Pour-over kettle', category: 'Kitchen', price: 1890, color: '#3D5A80', shape: 'kettle' },
  { id: 4, name: 'Dot-grid notebook', category: 'Desk', price: 380, color: '#C9A227', shape: 'book' },
  { id: 5, name: 'Brass pen', category: 'Desk', price: 990, color: '#B5835A', shape: 'pen' },
  { id: 6, name: 'Desk lamp', category: 'Desk', price: 2450, color: '#5C4D7D', shape: 'lamp' },
  { id: 7, name: 'Canvas tote', category: 'Bags', price: 690, color: '#2A9D8F', shape: 'tote' },
  { id: 8, name: 'Zip pouch', category: 'Bags', price: 420, color: '#E76F51', shape: 'pouch' },
  { id: 9, name: 'Weekend duffel', category: 'Bags', price: 3200, color: '#264653', shape: 'duffel' },
];

const SHAPES = {
  mug: '<rect x="26" y="30" width="36" height="40" rx="6"/><path d="M62 40h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" stroke-width="5"/>',
  towel: '<rect x="28" y="22" width="44" height="56" rx="4"/><rect x="28" y="62" width="44" height="6" fill-opacity=".35" fill="#000"/>',
  kettle: '<path d="M30 70h40l-4-30H34z"/><path d="M70 50l14-14" stroke="#fff" stroke-width="5"/><rect x="42" y="30" width="16" height="8" rx="3"/>',
  book: '<rect x="30" y="20" width="40" height="60" rx="4"/><rect x="34" y="20" width="4" height="60" fill-opacity=".35" fill="#000"/>',
  pen: '<rect x="46" y="16" width="8" height="64" rx="4" transform="rotate(30 50 48)"/>',
  lamp: '<path d="M36 34h28l-8-14H44z"/><rect x="48" y="34" width="4" height="34"/><rect x="36" y="68" width="28" height="6" rx="3"/>',
  tote: '<rect x="28" y="38" width="44" height="40" rx="4"/><path d="M38 38v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#fff" stroke-width="5"/>',
  pouch: '<rect x="24" y="36" width="52" height="32" rx="8"/><rect x="24" y="42" width="52" height="4" fill-opacity=".35" fill="#000"/>',
  duffel: '<rect x="18" y="40" width="64" height="30" rx="14"/><path d="M38 40v-6h24v6" fill="none" stroke="#fff" stroke-width="5"/>',
};

const peso = (n) => `₱${n.toLocaleString('en-PH')}`;
const $ = (id) => document.getElementById(id);

const state = { query: '', category: 'All', sort: 'featured', cart: loadCart() };

function loadCart() {
  try { return JSON.parse(localStorage.getItem('daily-goods-cart')) || {}; } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem('daily-goods-cart', JSON.stringify(state.cart)); } catch { /* private mode */ }
}

function visibleProducts() {
  const q = state.query.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if (window.FEATURES.filters) {
    if (state.category !== 'All') list = list.filter((p) => p.category === state.category);
    if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderGrid() {
  const list = visibleProducts();
  $('result-count').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
  $('grid').innerHTML = list.length ? list.map((p) => `
    <li class="card">
      <div class="card__art" style="background:${p.color}1f">
        <svg viewBox="0 0 100 100" aria-hidden="true" fill="${p.color}">${SHAPES[p.shape]}</svg>
      </div>
      <div class="card__body">
        <span class="card__cat">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="card__row">
          <strong>${peso(p.price)}</strong>
          <button class="add" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </li>`).join('') : '<li class="empty">No products match. Try another search.</li>';
}

function renderFilters() {
  if (!window.FEATURES.filters) return;
  $('filters').hidden = false;
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.category))];
  $('chips').innerHTML = cats.map((c) => `<button class="chip" aria-pressed="${c === state.category}" data-cat="${c}">${c}</button>`).join('');
}

function renderCart() {
  const lines = Object.entries(state.cart).filter(([, qty]) => qty > 0);
  const count = lines.reduce((n, [, qty]) => n + qty, 0);
  const total = lines.reduce((sum, [id, qty]) => sum + PRODUCTS.find((p) => p.id === +id).price * qty, 0);
  $('cart-count').textContent = count;
  $('cart-total').textContent = peso(total);
  $('checkout').disabled = count === 0;
  $('cart-lines').innerHTML = lines.length ? lines.map(([id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === +id);
    return `<li class="line">
      <span class="line__dot" style="background:${p.color}"></span>
      <span class="line__name">${p.name}</span>
      <span class="qty">
        <button data-dec="${p.id}" aria-label="Remove one ${p.name}">−</button>
        <span>${qty}</span>
        <button data-inc="${p.id}" aria-label="Add one ${p.name}">+</button>
      </span>
      <strong>${peso(p.price * qty)}</strong>
    </li>`;
  }).join('') : '<li class="empty">Your cart is empty.</li>';
}

function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2200);
}

function setCart(open) {
  $('drawer').classList.toggle('is-open', open);
  $('drawer').setAttribute('aria-hidden', String(!open));
  $('scrim').hidden = !open;
}

function change(id, delta) {
  state.cart[id] = Math.max(0, (state.cart[id] || 0) + delta);
  saveCart();
  renderCart();
}

function showBuildInfo() {
  const info = window.BUILD_INFO || {};
  if (!info.env || info.env === 'production') return;
  const bar = $('build-bar');
  bar.hidden = false;
  bar.textContent = `Preview · ${info.branch || 'unknown branch'}${info.commit ? ` · ${info.commit.slice(0, 7)}` : ''}`;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.id) { change(t.dataset.id, 1); toast('Added to cart'); }
  if (t.dataset.inc) change(t.dataset.inc, 1);
  if (t.dataset.dec) change(t.dataset.dec, -1);
  if (t.dataset.cat) { state.category = t.dataset.cat; renderFilters(); renderGrid(); }
});
$('search').addEventListener('input', (e) => { state.query = e.target.value; renderGrid(); });
$('sort').addEventListener('change', (e) => { state.sort = e.target.value; renderGrid(); });
$('open-cart').addEventListener('click', () => setCart(true));
$('close-cart').addEventListener('click', () => setCart(false));
$('scrim').addEventListener('click', () => setCart(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setCart(false); });
$('checkout').addEventListener('click', () => {
  state.cart = {};
  saveCart();
  renderCart();
  setCart(false);
  toast('Order placed (demo only, nothing was charged)');
});

showBuildInfo();
renderFilters();
renderGrid();
renderCart();
