/* ================================================================
   SHANMUGA COFFEE BAR — Application Logic
   app.js: Menu Data, Cart State, Billing, Audio, Dashboard
   ================================================================ */

'use strict';

// ── Image URLs (real Unsplash CDN photos) ──────────────────────
const IMG = {
  // Coffee — South Indian filter coffee in brass tumbler
  filterCoffee : 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=420&q=85&fit=crop',
  // Black coffee — espresso in a dark cup
  blackCoffee  : 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=420&q=85&fit=crop',
  // Cold coffee — iced coffee in a tall glass
  coldCoffee   : 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=420&q=85&fit=crop',
  // Tea — classic hot cup of tea
  tea          : 'https://images.unsplash.com/photo-1564890369478-c89ca3d9cde4?w=420&q=85&fit=crop',
  // Masala Tea — Indian masala chai with spices
  masalaTea    : 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=420&q=85&fit=crop',
  // Ginger Tea — ginger tea in a glass
  gingerTea    : 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=420&q=85&fit=crop',
  // Lemon Tea — lemon slices and tea
  lemonTea     : 'https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=420&q=85&fit=crop',
  // Cardamom Tea — chai with spices
  cardamomTea  : 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=420&q=85&fit=crop',
  // Medu Vada — crispy South Indian vada
  vada         : 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=420&q=85&fit=crop',
  // Egg Bonda — fried egg snack
  eggBonda     : 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=420&q=85&fit=crop',
  // Masala Bonda — potato bonda / aloo bonda
  masalaBonda  : 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=420&q=85&fit=crop',
  // Samosa — crispy triangle samosa
  samosa       : 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=420&q=85&fit=crop',
  // Bread Bonda — fried bread snack
  breadBonda   : 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=420&q=85&fit=crop',
  // Onion Pakoda — onion fritters
  onionPakoda  : 'https://images.unsplash.com/photo-1630409351241-e90e7c9a70a8?w=420&q=85&fit=crop',
  // Dal Vada — lentil vada
  dalVada      : 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=420&q=85&fit=crop',
  // Banana Bajji — banana fritter
  bananaBajji  : 'https://images.unsplash.com/photo-1571167530149-c1105da4c2c4?w=420&q=85&fit=crop',
};

// Fallback for broken images
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=420&q=85&fit=crop';

// ── Menu Data ──────────────────────────────────────────────────
const MENU = [
  // ── Beverages: Coffee
  { id: 'filter-coffee',   name: 'Filter Coffee',     category: 'coffee',  price: 20, image: IMG.filterCoffee,  desc: 'Rich South Indian filter coffee in a brass tumbler', badge: 'Bestseller' },
  { id: 'black-coffee',    name: 'Black Coffee',       category: 'coffee',  price: 20, image: IMG.blackCoffee,   desc: 'Strong dark roast black coffee, no milk' },
  { id: 'cold-coffee',     name: 'Cold Coffee',        category: 'coffee',  price: 20, image: IMG.coldCoffee,    desc: 'Chilled coffee with ice, served refreshingly cool' },

  // ── Beverages: Tea
  { id: 'tea',             name: 'Tea',                category: 'tea',     price: 15, image: IMG.tea,           desc: 'Classic hot tea brewed to perfection', badge: 'Popular' },
  { id: 'masala-tea',      name: 'Masala Tea',         category: 'tea',     price: 15, image: IMG.masalaTea,     desc: 'Spiced chai with cardamom, ginger & cinnamon' },
  { id: 'ginger-tea',      name: 'Ginger Tea',         category: 'tea',     price: 15, image: IMG.gingerTea,     desc: 'Hot tea with fresh ginger for a spicy kick' },
  { id: 'lemon-tea',       name: 'Lemon Tea',          category: 'tea',     price: 15, image: IMG.lemonTea,      desc: 'Refreshing tea with fresh lemon squeeze' },
  { id: 'cardamom-tea',    name: 'Cardamom Tea',       category: 'tea',     price: 15, image: IMG.cardamomTea,   desc: 'Aromatic tea infused with green cardamom pods' },

  // ── Snacks
  { id: 'vada',            name: 'Medu Vada',          category: 'snacks',  price: 8,  image: IMG.vada,          desc: 'Crispy donut-shaped lentil fritter with sambar & chutney', badge: 'Traditional' },
  { id: 'egg-bonda',       name: 'Egg Bonda',          category: 'snacks',  price: 8,  image: IMG.eggBonda,      desc: 'Deep-fried egg coated in spiced chickpea batter' },
  { id: 'masala-bonda',    name: 'Masala Bonda',       category: 'snacks',  price: 8,  image: IMG.masalaBonda,   desc: 'Crispy potato masala bonda, golden & flavourful' },
  { id: 'samosa',          name: 'Samosa',             category: 'snacks',  price: 8,  image: IMG.samosa,        desc: 'Flaky pastry stuffed with spiced potato filling' },
  { id: 'bread-bonda',     name: 'Bread Bonda',        category: 'snacks',  price: 8,  image: IMG.breadBonda,    desc: 'Soft bread encasing a delicious potato masala' },
  { id: 'onion-pakoda',    name: 'Onion Pakoda',       category: 'snacks',  price: 8,  image: IMG.onionPakoda,   desc: 'Crispy onion fritters with green chilli & coriander' },
  { id: 'dal-vada',        name: 'Dal Vada',           category: 'snacks',  price: 8,  image: IMG.dalVada,       desc: 'Spiced lentil patty fried to golden perfection' },
  { id: 'banana-baji',     name: 'Banana Bajji',       category: 'snacks',  price: 8,  image: IMG.bananaBajji,   desc: 'Sweet ripe banana dipped in batter & deep fried' },
];

const CATEGORIES = [
  { id: 'all',    label: '🍽️ All Items' },
  { id: 'coffee', label: '☕ Coffee' },
  { id: 'tea',    label: '🫖 Tea' },
  { id: 'snacks', label: '🍟 Snacks' },
];

const TAX_RATE = 0.05;   // 5% GST (2.5% CGST + 2.5% SGST)

// ── State ──────────────────────────────────────────────────────
let cart        = {};   // { itemId: { item, qty } }
let activeTab   = 'menu';
let activeCategory = 'all';
let searchQuery = '';
let paymentMethod = 'cash';
let invoiceCounter = parseInt(localStorage.getItem('scb_inv') || '1000');
let salesHistory = JSON.parse(localStorage.getItem('scb_history') || '[]');

// ── DOM Refs ───────────────────────────────────────────────────
const $id = id => document.getElementById(id);

// ── Audio Engine ───────────────────────────────────────────────
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) audioCtx = new AudioCtx();
}

function playAddToCart() {
  try {
    ensureAudio();
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
    osc.start(); osc.stop(audioCtx.currentTime + 0.18);
  } catch(e) {}
}

function playCheckout() {
  try {
    ensureAudio();
    [523, 659, 784, 1046].forEach((freq, i) => {
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.18, audioCtx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.12 + 0.25);
      osc.start(audioCtx.currentTime + i * 0.12);
      osc.stop(audioCtx.currentTime + i * 0.12 + 0.25);
    });
  } catch(e) {}
}

// ── Toast ──────────────────────────────────────────────────────
function showToast(msg, type = 'info') {
  const container = $id('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✅' : type === 'error' ? '❌' : '✨'}</span> ${msg}`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2900);
}

// ── Cart Logic ─────────────────────────────────────────────────
function addToCart(itemId) {
  const item = MENU.find(m => m.id === itemId);
  if (!item) return;
  if (cart[itemId]) {
    cart[itemId].qty += 1;
  } else {
    cart[itemId] = { item, qty: 1 };
  }
  playAddToCart();
  renderCart();
  showToast(`${item.name} added to cart`);
}

function updateQty(itemId, delta) {
  if (!cart[itemId]) return;
  cart[itemId].qty += delta;
  if (cart[itemId].qty <= 0) delete cart[itemId];
  renderCart();
}

function removeFromCart(itemId) {
  delete cart[itemId];
  renderCart();
}

function clearCart() {
  cart = {};
  renderCart();
}

function getCartItems() {
  return Object.values(cart);
}

function cartSubtotal() {
  return getCartItems().reduce((s, e) => s + e.item.price * e.qty, 0);
}

function cartTax() {
  return parseFloat((cartSubtotal() * TAX_RATE).toFixed(2));
}

function cartTotal() {
  return cartSubtotal() + cartTax();
}

function cartItemCount() {
  return getCartItems().reduce((s, e) => s + e.qty, 0);
}

// ── Render Cart ────────────────────────────────────────────────
function renderCart() {
  const items = getCartItems();
  const listEl = $id('cart-items-list');
  const emptyEl = $id('cart-empty');
  const countEl = $id('cart-count-badge');
  const clearBtn = $id('clear-cart-btn');

  countEl.textContent = cartItemCount();

  if (items.length === 0) {
    listEl.innerHTML = '';
    emptyEl.style.display = 'flex';
    clearBtn.style.display = 'none';
  } else {
    emptyEl.style.display = 'none';
    clearBtn.style.display = '';
    listEl.innerHTML = items.map(({ item, qty }) => `
      <div class="cart-item" data-id="${item.id}">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src=FALLBACK_IMG">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-unit-price">₹${item.price} × ${qty}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
          <span class="qty-value">${qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
        <div class="cart-item-total">₹${item.price * qty}</div>
        <button class="remove-item-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
      </div>
    `).join('');
  }

  // Totals
  const sub = cartSubtotal();
  const tax = cartTax();
  const tot = cartTotal();
  const cgst = (tax / 2).toFixed(2);

  $id('subtotal-val').textContent = `₹${sub.toFixed(2)}`;
  $id('cgst-val').textContent     = `₹${cgst}`;
  $id('sgst-val').textContent     = `₹${cgst}`;
  $id('total-val').textContent    = `₹${tot.toFixed(2)}`;

  $id('checkout-btn').disabled = items.length === 0;

  // Update header stats
  updateHeaderStats();
}

// ── Render Menu ────────────────────────────────────────────────
function renderMenu() {
  const grid = $id('product-grid');
  let filtered = MENU;

  if (activeCategory !== 'all') {
    filtered = filtered.filter(m => m.category === activeCategory);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-light);">
      <div style="font-size:48px;margin-bottom:12px">🔍</div>
      <div>No items found for "<strong>${searchQuery}</strong>"</div>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="product-card" onclick="addToCart('${item.id}')" title="Click to add to cart">
      <div class="product-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src=FALLBACK_IMG">
        ${item.badge ? `<div class="product-badge">${item.badge}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-name">${item.name}</div>
        <div class="product-desc">${item.desc}</div>
        <div class="product-footer">
          <div class="product-price">₹${item.price}<span>/item</span></div>
          <button class="add-btn" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Category Chips ─────────────────────────────────────────────
function renderCategoryChips() {
  const container = $id('category-chips');
  container.innerHTML = CATEGORIES.map(cat => `
    <button class="chip ${cat.id === activeCategory ? 'active' : ''}"
            onclick="selectCategory('${cat.id}')">${cat.label}</button>
  `).join('');
}

function selectCategory(catId) {
  activeCategory = catId;
  renderCategoryChips();
  renderMenu();
}

// ── Tab Navigation ─────────────────────────────────────────────
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
  document.querySelector(`.nav-tab[data-tab="${tab}"]`).classList.add('active');

  // Show/hide correct panels
  if (tab === 'menu') {
    $id('menu-panel').style.display = '';
    $id('cart-panel').style.display = '';
    $id('dashboard-panel').classList.remove('active');
  } else if (tab === 'dashboard') {
    $id('menu-panel').style.display = 'none';
    $id('cart-panel').style.display = 'none';
    $id('dashboard-panel').classList.add('active');
    renderDashboard();
  }
}

// ── Live Clock ─────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  $id('live-clock').textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  $id('live-date').textContent  = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// ── Header Stats ───────────────────────────────────────────────
function updateHeaderStats() {
  const todaySales = salesHistory
    .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
    .reduce((sum, s) => sum + s.total, 0);
  $id('stat-orders').textContent  = salesHistory.filter(s => new Date(s.date).toDateString() === new Date().toDateString()).length;
  $id('stat-revenue').textContent = `₹${todaySales.toFixed(0)}`;
}

// ── Checkout Modal ─────────────────────────────────────────────
function openCheckout() {
  if (getCartItems().length === 0) return;
  paymentMethod = 'cash';
  renderReceipt();
  $id('modal-overlay').classList.add('open');
  document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('selected'));
  document.querySelector('.pay-method-btn[data-method="cash"]').classList.add('selected');
}

function closeCheckout() {
  $id('modal-overlay').classList.remove('open');
}

function selectPayment(method) {
  paymentMethod = method;
  document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('selected'));
  document.querySelector(`.pay-method-btn[data-method="${method}"]`).classList.add('selected');
}

function renderReceipt() {
  const items = getCartItems();
  const now   = new Date();
  const invNo = `SCB-${++invoiceCounter}`;
  localStorage.setItem('scb_inv', invoiceCounter);

  const sub  = cartSubtotal();
  const tax  = cartTax();
  const tot  = cartTotal();
  const cgst = (tax / 2).toFixed(2);

  $id('receipt-invoice-no').textContent  = invNo;
  $id('receipt-datetime').textContent    = now.toLocaleString('en-IN');

  const tbody = $id('receipt-items-body');
  tbody.innerHTML = items.map(({ item, qty }) => `
    <tr>
      <td>${item.name}</td>
      <td style="text-align:center">${qty}</td>
      <td style="text-align:right">₹${item.price}</td>
      <td>₹${(item.price * qty).toFixed(2)}</td>
    </tr>
  `).join('');

  $id('r-subtotal').textContent = `₹${sub.toFixed(2)}`;
  $id('r-cgst').textContent     = `₹${cgst}`;
  $id('r-sgst').textContent     = `₹${cgst}`;
  $id('r-total').textContent    = `₹${tot.toFixed(2)}`;

  // Store for confirmation
  $id('modal-overlay').dataset.invNo = invNo;
  $id('modal-overlay').dataset.total = tot;
}

function confirmPayment() {
  const invNo = $id('modal-overlay').dataset.invNo;
  const total = parseFloat($id('modal-overlay').dataset.total);
  const items = getCartItems();
  const now   = new Date();

  // Save to history
  const record = {
    invoiceNo: invNo,
    date: now.toISOString(),
    items: items.map(e => ({ name: e.item.name, qty: e.qty, price: e.item.price })),
    subtotal: cartSubtotal(),
    tax: cartTax(),
    total,
    paymentMethod,
  };
  salesHistory.unshift(record);
  localStorage.setItem('scb_history', JSON.stringify(salesHistory.slice(0, 500)));

  // Close modal
  closeCheckout();
  // Clear cart
  clearCart();
  // Play sound
  playCheckout();
  // Show success overlay
  showSuccessOverlay(invNo, total);
}

// ── Success Overlay ────────────────────────────────────────────
function showSuccessOverlay(invNo, total) {
  const overlay = $id('success-overlay');
  $id('success-inv').textContent   = invNo;
  $id('success-total').textContent = `₹${total.toFixed(2)}`;
  overlay.classList.add('show');
  setTimeout(() => overlay.classList.remove('show'), 3000);
}

// ── Print Receipt ──────────────────────────────────────────────
function printReceipt() {
  window.print();
}

// ── Dashboard ──────────────────────────────────────────────────
function renderDashboard() {
  const today = salesHistory.filter(s => new Date(s.date).toDateString() === new Date().toDateString());
  const totalRevenue = salesHistory.reduce((s, r) => s + r.total, 0);
  const todayRevenue = today.reduce((s, r) => s + r.total, 0);

  $id('dash-total-orders').textContent   = salesHistory.length;
  $id('dash-today-orders').textContent   = today.length;
  $id('dash-total-revenue').textContent  = `₹${totalRevenue.toFixed(2)}`;
  $id('dash-today-revenue').textContent  = `₹${todayRevenue.toFixed(2)}`;

  // Best seller
  const itemCount = {};
  salesHistory.forEach(r => r.items.forEach(i => {
    itemCount[i.name] = (itemCount[i.name] || 0) + i.qty;
  }));
  const bestSeller = Object.entries(itemCount).sort((a,b) => b[1]-a[1])[0];
  $id('dash-best-seller').textContent = bestSeller ? `${bestSeller[0]} (${bestSeller[1]})` : '—';

  // History table
  const tbody = $id('history-tbody');
  if (salesHistory.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-light)">No transactions yet. Start billing! ☕</td></tr>`;
    return;
  }
  tbody.innerHTML = salesHistory.slice(0, 50).map(r => `
    <tr>
      <td><strong>${r.invoiceNo}</strong></td>
      <td>${new Date(r.date).toLocaleDateString('en-IN')}</td>
      <td>${new Date(r.date).toLocaleTimeString('en-IN', {hour:'2-digit',minute:'2-digit'})}</td>
      <td>${r.items.map(i => `${i.name} ×${i.qty}`).join(', ')}</td>
      <td><strong>₹${r.total.toFixed(2)}</strong></td>
      <td><span class="badge-paid">${r.paymentMethod.toUpperCase()}</span></td>
    </tr>
  `).join('');
}

// ── Init ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryChips();
  renderMenu();
  renderCart();
  updateClock();
  setInterval(updateClock, 1000);
  updateHeaderStats();

  // Search
  $id('search-input').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Nav tabs
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Checkout / Modal
  $id('checkout-btn').addEventListener('click', openCheckout);
  $id('modal-close').addEventListener('click', closeCheckout);
  $id('confirm-payment-btn').addEventListener('click', confirmPayment);
  $id('print-btn').addEventListener('click', printReceipt);
  $id('clear-cart-btn').addEventListener('click', () => { clearCart(); showToast('Cart cleared', 'info'); });

  // Close modal on backdrop click
  $id('modal-overlay').addEventListener('click', e => {
    if (e.target === $id('modal-overlay')) closeCheckout();
  });

  // Payment methods
  document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.addEventListener('click', () => selectPayment(btn.dataset.method));
  });
});
