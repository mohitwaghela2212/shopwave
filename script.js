/* ============================================================
   SHOPWAVE — Premium JavaScript
   Features: Products, Cart, Filters, Toasts, Scroll Reveal,
             Navbar transitions, Newsletter, Animations
   ============================================================ */

/* ============================================================
   1. PRODUCT DATA
   ============================================================ */
const PRODUCTS = [
  { id:1,  name:"Wireless Noise-Cancelling Headphones", category:"Electronics",   price:89.99,  originalPrice:129.99, rating:4.8, reviewCount:2340, badge:"Best Seller", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&q=80", featured:true  },
  { id:2,  name:"Minimalist Leather Watch",             category:"Fashion",        price:149.00, originalPrice:null,   rating:4.7, reviewCount:891,  badge:"New",         image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop&q=80", featured:true  },
  { id:3,  name:"Portable Bluetooth Speaker",           category:"Electronics",   price:59.99,  originalPrice:79.99,  rating:4.5, reviewCount:1120, badge:"Sale",        image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop&q=80", featured:true  },
  { id:4,  name:"Premium Yoga Mat",                     category:"Sports",         price:45.00,  originalPrice:60.00,  rating:4.9, reviewCount:678,  badge:null,          image:"https://images.unsplash.com/photo-1601925228103-a65ff7b2c89a?w=500&h=500&fit=crop&q=80", featured:true  },
  { id:5,  name:"Ceramic Coffee Mug Set",               category:"Home & Living",  price:34.99,  originalPrice:null,   rating:4.6, reviewCount:445,  badge:"New",         image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop&q=80", featured:false },
  { id:6,  name:"Running Sneakers Pro",                 category:"Fashion",        price:119.99, originalPrice:159.99, rating:4.4, reviewCount:2100, badge:"Sale",        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&q=80", featured:false },
  { id:7,  name:"Smart Fitness Tracker",                category:"Electronics",   price:79.00,  originalPrice:99.00,  rating:4.3, reviewCount:980,  badge:null,          image:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop&q=80", featured:false },
  { id:8,  name:"Linen Tote Bag",                       category:"Fashion",        price:29.99,  originalPrice:null,   rating:4.7, reviewCount:320,  badge:"New",         image:"https://images.unsplash.com/photo-1561861422-a549073e547a?w=500&h=500&fit=crop&q=80", featured:false },
  { id:9,  name:"Stainless Steel Water Bottle",         category:"Sports",         price:24.99,  originalPrice:34.99,  rating:4.8, reviewCount:3400, badge:"Best Seller", image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop&q=80", featured:false },
  { id:10, name:"Aromatherapy Diffuser",                category:"Home & Living",  price:39.99,  originalPrice:55.00,  rating:4.5, reviewCount:712,  badge:"Sale",        image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=500&fit=crop&q=80", featured:false },
  { id:11, name:"Mechanical Keyboard TKL",              category:"Electronics",   price:109.00, originalPrice:139.00, rating:4.6, reviewCount:550,  badge:null,          image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop&q=80", featured:false },
  { id:12, name:"Scented Soy Candle",                   category:"Home & Living",  price:18.99,  originalPrice:null,   rating:4.9, reviewCount:1890, badge:"Best Seller", image:"https://images.unsplash.com/photo-1603905627304-2c7a4ed87e36?w=500&h=500&fit=crop&q=80", featured:false },
  { id:13, name:"Resistance Bands Set",                 category:"Sports",         price:22.99,  originalPrice:35.00,  rating:4.4, reviewCount:2670, badge:"Sale",        image:"https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&h=500&fit=crop&q=80", featured:false },
  { id:14, name:"Wireless Charging Pad",                category:"Electronics",   price:34.99,  originalPrice:49.99,  rating:4.2, reviewCount:430,  badge:null,          image:"https://images.unsplash.com/photo-1591799265444-d66432b91588?w=500&h=500&fit=crop&q=80", featured:false },
  { id:15, name:"Embroidered Hoodie",                   category:"Fashion",        price:69.99,  originalPrice:null,   rating:4.6, reviewCount:760,  badge:"New",         image:"https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&h=500&fit=crop&q=80", featured:false },
  { id:16, name:"Bamboo Cutting Board Set",             category:"Home & Living",  price:27.99,  originalPrice:40.00,  rating:4.7, reviewCount:1230, badge:"Sale",        image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop&q=80", featured:false }
];

/* ============================================================
   2. CART UTILITIES
   ============================================================ */

/** Load cart array from localStorage */
function getCart() {
  try { return JSON.parse(localStorage.getItem('shopwave_cart')) || []; }
  catch { return []; }
}

/** Persist cart to localStorage */
function saveCart(cart) {
  localStorage.setItem('shopwave_cart', JSON.stringify(cart));
}

/** Add product to cart (or increase qty) */
function addToCart(productId, qty = 1) {
  const cart    = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, category: product.category, price: product.price, image: product.image, qty });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`Added to cart!`, 'success', product.name);
}

/** Remove item from cart */
function removeFromCart(productId) {
  saveCart(getCart().filter(item => item.id !== productId));
  updateCartCount();
}

/** Change qty by delta; remove if reaches 0 */
function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId); return; }
  saveCart(cart);
  updateCartCount();
}

/** Wipe cart */
function clearCart() {
  saveCart([]);
  updateCartCount();
}

/** Sum of price × qty */
function getCartTotal() {
  return getCart().reduce((s, i) => s + i.price * i.qty, 0);
}

/** Total qty of all items */
function getCartItemCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

/* ============================================================
   3. CART COUNT BADGE
   ============================================================ */
function updateCartCount() {
  const badge = document.querySelector('.cart-count');
  if (!badge) return;
  const count = getCartItemCount();
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

/* ============================================================
   4. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = 'info', detail = '') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const iconMap = { success: 'fa-check', error: 'fa-xmark', info: 'fa-bag-shopping' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon-wrap"><i class="fa-solid ${iconMap[type] || 'fa-bell'}"></i></div>
    <div class="toast-msg">
      <strong>${message}</strong>
      ${detail ? `<span>${detail}</span>` : ''}
    </div>`;

  container.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 500); }, 3200);
}

/* ============================================================
   5. PRODUCT CARD BUILDER
   ============================================================ */

/** Generate star HTML for a given rating */
function buildStars(rating, count) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating))       stars += '<i class="fa-solid fa-star"></i>';
    else if (i - 0.5 <= rating)        stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    else                               stars += '<i class="fa-regular fa-star"></i>';
  }
  return `<div class="stars">${stars}<span class="count">(${count.toLocaleString()})</span></div>`;
}

/** Badge colour map */
function badgeClass(badge) {
  if (!badge) return '';
  const map = { 'Best Seller': 'badge-gold', 'New': 'badge-new', 'Sale': 'badge-sale' };
  return map[badge] || 'badge-dark';
}

/** Build a full product card HTML string */
function buildCard(product) {
  const badgeHTML = product.badge
    ? `<span class="badge ${badgeClass(product.badge)} product-badge">${product.badge}</span>` : '';
  const origHTML = product.originalPrice
    ? `<div class="product-price-orig">$${product.originalPrice.toFixed(2)}</div>` : '';

  return `
  <article class="product-card reveal" data-id="${product.id}">
    <div class="product-img-wrap">
      ${badgeHTML}
      <button class="product-wish" aria-label="Add to wishlist" title="Wishlist">
        <i class="fa-regular fa-heart"></i>
      </button>
      <img src="${product.image}" alt="${product.name}" loading="lazy" width="500" height="500">
      <div class="product-overlay">
        <button class="quick-add-btn" onclick="addToCart(${product.id})">
          <i class="fa-solid fa-cart-plus"></i> Quick Add
        </button>
      </div>
    </div>
    <div class="product-body">
      <div class="product-category">${product.category}</div>
      <h3 class="product-name">${product.name}</h3>
      ${buildStars(product.rating, product.reviewCount)}
      <div class="product-footer">
        <div>
          ${origHTML}
          <div class="product-price">$${product.price.toFixed(2)}</div>
        </div>
        <button class="btn-add-cart" onclick="addToCart(${product.id})" title="Add to Cart" aria-label="Add ${product.name} to cart">
          <i class="fa-solid fa-plus"></i>
        </button>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   6. NAVBAR — transparency + scroll + hamburger
   ============================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  // Highlight active page link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Scroll handler: make transparent navbar solid after 60px
  if (navbar && navbar.classList.contains('transparent')) {
    const onScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.remove('transparent');
        navbar.classList.add('solid');
      } else {
        navbar.classList.remove('solid');
        navbar.classList.add('transparent');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  // Hamburger toggle
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', isOpen);
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  updateCartCount();
}

/* ============================================================
   7. SCROLL REVEAL (Intersection Observer)
   ============================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ============================================================
   8. HOME PAGE
   ============================================================ */
function initHomePage() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 6);
  grid.innerHTML = featured.map(buildCard).join('');
  // Re-run reveal for dynamically added cards
  initScrollReveal();
}

/** Newsletter form handler */
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast('You\'re subscribed!', 'success', input.value);
  input.value = '';
}

/* ============================================================
   9. PRODUCTS PAGE — grid + live filters
   ============================================================ */
function initProductsPage() {
  const grid     = document.getElementById('productsGrid');
  const searchEl = document.getElementById('searchInput');
  const catEl    = document.getElementById('categoryFilter');
  const priceEl  = document.getElementById('priceFilter');
  const countEl  = document.getElementById('resultCount');

  if (!grid) return;

  renderGrid(PRODUCTS);

  [searchEl, catEl, priceEl].forEach(el => { if (el) el.addEventListener('input', applyFilters); });

  function applyFilters() {
    const q   = searchEl  ? searchEl.value.toLowerCase().trim() : '';
    const cat = catEl     ? catEl.value : 'all';
    const pr  = priceEl   ? priceEl.value : 'all';

    const result = PRODUCTS.filter(p => {
      const matchQ   = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      const matchCat = cat === 'all' || p.category === cat;
      let   matchPr  = true;
      if      (pr === 'under25')  matchPr = p.price < 25;
      else if (pr === '25-50')    matchPr = p.price >= 25  && p.price <= 50;
      else if (pr === '50-100')   matchPr = p.price > 50   && p.price <= 100;
      else if (pr === 'over100')  matchPr = p.price > 100;
      return matchQ && matchCat && matchPr;
    });

    renderGrid(result);
    if (countEl) countEl.innerHTML = `Showing <strong>${result.length}</strong> of <strong>${PRODUCTS.length}</strong> products`;
  }

  function renderGrid(items) {
    if (!items.length) {
      grid.innerHTML = `
        <div class="no-results">
          <i class="fa-solid fa-magnifying-glass"></i>
          <h3>No products found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>`;
      return;
    }
    grid.innerHTML = items.map(buildCard).join('');
    initScrollReveal();
  }
}

/* ============================================================
   10. CART PAGE
   ============================================================ */
function initCartPage() {
  const cartItemsEl = document.getElementById('cartItems');
  if (!cartItemsEl) return;

  renderCart();

  document.getElementById('clearCartBtn')?.addEventListener('click', () => {
    if (confirm('Clear your entire cart?')) {
      clearCart();
      renderCart();
      showToast('Cart cleared', 'info');
    }
  });
}

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const summaryEl   = document.getElementById('summaryPanel');
  const countEl     = document.getElementById('cartItemCount');
  const subtotalEl  = document.getElementById('cartSubtotal');
  const shippingEl  = document.getElementById('cartShipping');
  const totalEl     = document.getElementById('cartTotal');

  const cart = getCart();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '';
    if (cartEmptyEl) cartEmptyEl.style.display = 'block';
    if (summaryEl)   summaryEl.style.display   = 'none';
    return;
  }

  if (cartEmptyEl) cartEmptyEl.style.display = 'none';
  if (summaryEl)   summaryEl.style.display   = 'block';

  if (countEl) countEl.textContent = `(${getCartItemCount()} items)`;

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" id="ci-${item.id}">
      <div class="cart-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div>
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-unit">$${item.price.toFixed(2)} each</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="handleQty(${item.id},-1)" aria-label="Decrease quantity">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="handleQty(${item.id},+1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <div class="cart-item-total">$${(item.price * item.qty).toFixed(2)}</div>
        <button class="remove-btn" onclick="handleRemove(${item.id})" aria-label="Remove ${item.name}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>`).join('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total    = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  if (totalEl)    totalEl.textContent    = `$${total.toFixed(2)}`;
}

function handleQty(id, delta) { changeQty(id, delta); renderCart(); }
function handleRemove(id)     { removeFromCart(id); renderCart(); showToast('Item removed', 'info'); }

/* ============================================================
   11. CHECKOUT PAGE
   ============================================================ */
function initCheckoutPage() {
  const itemsEl    = document.getElementById('checkoutSummaryItems');
  const totalEl    = document.getElementById('checkoutTotal');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const shippingEl = document.getElementById('checkoutShipping');
  const form       = document.getElementById('checkoutForm');
  const confirmEl  = document.getElementById('orderConfirmation');
  const formWrap   = document.getElementById('checkoutFormWrap');

  if (!itemsEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p style="color:var(--muted);font-size:0.9rem;text-align:center;padding:var(--s6) 0;">Your cart is empty.</p>';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="co-item">
      <div class="co-item-img"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>
      <div>
        <div class="co-item-name">${item.name}</div>
        <div class="co-item-qty">Qty: ${item.qty}</div>
      </div>
      <div class="co-item-price">$${(item.price * item.qty).toFixed(2)}</div>
    </div>`).join('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total    = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  if (totalEl)    totalEl.textContent    = `$${total.toFixed(2)}`;

  if (form) {
    // Remove error class on input
    form.querySelectorAll('.form-control').forEach(f => {
      f.addEventListener('input', () => f.classList.remove('error'));
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      // Required field check
      form.querySelectorAll('[required]').forEach(f => {
        f.classList.remove('error');
        if (!f.value.trim()) { f.classList.add('error'); valid = false; }
      });

      // Email format check
      const emailEl = form.querySelector('#email');
      if (emailEl && emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
        emailEl.classList.add('error');
        valid = false;
        showToast('Please enter a valid email address', 'error');
        return;
      }

      if (!valid) { showToast('Please fill in all required fields', 'error'); return; }

      // Success
      const orderId = 'SW-' + Math.random().toString(36).substring(2, 9).toUpperCase();
      document.getElementById('orderIdDisplay').textContent = orderId;

      clearCart();
      updateCartCount();

      if (formWrap)   formWrap.style.display = 'none';
      if (confirmEl)  {
        confirmEl.style.display = 'block';
        confirmEl.classList.add('show');
        confirmEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
}

/* ============================================================
   12. INIT — detect page and run the right module
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();

  const page = document.body.dataset.page;
  if (page === 'home')     initHomePage();
  if (page === 'products') initProductsPage();
  if (page === 'cart')     initCartPage();
  if (page === 'checkout') initCheckoutPage();
});
