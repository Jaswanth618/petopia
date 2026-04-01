// ============================================================
// PETOPIA — components.js  (Updated)
// ============================================================

const HEADER_HTML = `
<header class="main-header">
  <div class="header-top">
    <div class="logo-section">
      <a href="index.html"><img src="images/logo1.jpeg" alt="Petopia Logo" class="logo"></a>
    </div>
    <div class="search-section" style="position:relative;">
      <div class="search-box">
        <input type="text" id="global-search" placeholder="Search For More Than 10,000 Products" aria-label="Search products" oninput="handleGlobalSearch(this.value)" onkeydown="if(event.key==='Enter')triggerSearch()">
        <i class="fa-solid fa-magnifying-glass search-icon" onclick="triggerSearch()" aria-hidden="true"></i>
      </div>
      <div class="search-dropdown" id="search-dropdown" style="display:none;"></div>
    </div>
    <div class="header-extra">
      <span class="tagline">Care • Love • Happiness for Pets</span>
      <button class="login-btn" onclick="window.location.href='login.html'">
        <i class="fa-regular fa-user" aria-hidden="true"></i> Login
      </button>
    </div>
  </div>
  <nav class="header-nav" aria-label="Main navigation">
    <div class="category-dropdown" role="button" aria-haspopup="true" tabindex="0">
      Shop by Category <span class="dropdown-arrow" aria-hidden="true">&#9660;</span>
      <ul class="category-menu" role="menu">
        <li role="menuitem" onclick="navigateTo('index.html#food-section')"><i class="fa-solid fa-bowl-food"></i> Food</li>
        <li role="menuitem" onclick="navigateTo('index.html#toys-section')"><i class="fa-solid fa-paw"></i> Toys</li>
        <li role="menuitem" onclick="navigateTo('index.html#clothing-section')"><i class="fa-solid fa-shirt"></i> Clothes</li>
        <li role="menuitem" onclick="navigateTo('index.html#medication-section')"><i class="fa-solid fa-capsules"></i> Medication</li>
      </ul>
    </div>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li class="pages-dropdown" role="button" aria-haspopup="true" tabindex="0">
        Pages <span class="dropdown-arrow">&#9660;</span>
        <ul class="pages-menu" role="menu">
          <li role="menuitem"><a href="vet-clinics.html"><i class="fa-solid fa-house-medical"></i> Vet Clinics</a></li>
          <li role="menuitem"><a href="pet-hospitals.html"><i class="fa-solid fa-hospital"></i> Pet Hospitals Nearby</a></li>
          <li role="menuitem"><a href="doctor-availability.html"><i class="fa-solid fa-user-doctor"></i> Doctors Availability</a></li>
          <li role="menuitem"><a href="adoption.html"><i class="fa-solid fa-heart"></i> Pet Adoption</a></li>
          <li role="menuitem"><a href="wishlist.html"><i class="fa-solid fa-heart-circle-plus"></i> Wishlist</a></li>
          <li role="menuitem"><a href="cart.html"><i class="fa-solid fa-cart-shopping"></i> Cart</a></li>
          <li role="menuitem"><a href="checkout.html"><i class="fa-solid fa-credit-card"></i> Checkout</a></li>
          <li role="menuitem"><a href="login.html"><i class="fa-solid fa-user"></i> Login / Signup</a></li>
        </ul>
      </li>
      <li><a href="index.html#products">Shop</a></li>
      <li><a href="index.html#blog-section">Blog</a></li>
      <li><a href="index.html#contact-section">Contact</a></li>
    </ul>
    <div class="nav-icons">
      <i class="fa-regular fa-bell icon" aria-label="Notifications" tabindex="0"></i>
      <div style="position:relative;display:inline-flex;align-items:center;">
        <i class="fa-regular fa-heart icon" aria-label="Wishlist" tabindex="0" onclick="window.location.href='wishlist.html'" style="cursor:pointer"></i>
        <span class="wishlist-count" aria-live="polite" style="display:none;">0</span>
      </div>
      <div style="position:relative;display:inline-flex;align-items:center;">
        <i class="fa-solid fa-cart-shopping icon cart-icon" aria-label="Cart" tabindex="0" onclick="window.location.href='cart.html'" style="cursor:pointer"></i>
        <span class="cart-count" aria-live="polite" style="display:none;">0</span>
      </div>
    </div>
  </nav>
</header>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="footer-container">
    <div class="footer-col">
      <div class="footer-logo"><img src="images/logo1.jpeg" alt="Petopia Logo"></div>
      <p>Subscribe to our newsletter to get updates about our grand offers.</p>
      <div class="social-icons">
        <i class="fa-brands fa-facebook-f"></i>
        <i class="fa-brands fa-twitter"></i>
        <i class="fa-brands fa-pinterest-p"></i>
        <i class="fa-brands fa-instagram"></i>
        <i class="fa-brands fa-youtube"></i>
      </div>
    </div>
    <div class="footer-col">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Offers</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="index.html#contact-section">Contact Us</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h3>Help Center</h3>
      <ul>
        <li><a href="#">FAQs</a></li>
        <li><a href="#">Payment</a></li>
        <li><a href="#">Returns &amp; Refunds</a></li>
        <li><a href="checkout.html">Checkout</a></li>
        <li><a href="#">Delivery Information</a></li>
      </ul>
    </div>
    <div class="footer-col newsletter">
      <h3>Our Newsletter</h3>
      <p>Subscribe to our newsletter to get updates about our grand offers.</p>
      <div class="newsletter-box">
        <input type="email" placeholder="Enter Your Email Here">
        <button><i class="fa-solid fa-paper-plane"></i></button>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2026 Petopia. All rights reserved. &mdash; A.JASWANTH KUMAR - 24BCE1372</p>
  </div>
</footer>`;

function injectLayout() {
  const hp = document.getElementById('header-placeholder');
  const fp = document.getElementById('footer-placeholder');
  if (hp) hp.outerHTML = HEADER_HTML;
  if (fp) fp.outerHTML = FOOTER_HTML;
  setTimeout(() => {
    updateCartCount();
    updateWishlistCount();
    // Attach cart icon click for pages that use the injected header
    document.querySelectorAll('.cart-icon').forEach(el => {
      el.addEventListener('click', () => window.location.href = 'cart.html');
    });
    document.addEventListener('click', (e) => {
      const dd = document.getElementById('search-dropdown');
      const sb = document.querySelector('.search-box');
      if (dd && sb && !sb.contains(e.target)) dd.style.display = 'none';
    });
    // If on cart page, trigger renderCart after header is injected
    if (typeof renderCart === 'function') renderCart();
  }, 50);
}

// ---- CART ----
function getCart() { return JSON.parse(localStorage.getItem('cart')) || []; }
function saveCart(c) { localStorage.setItem('cart', JSON.stringify(c)); }

function addToCart(product) {
  let cart = getCart();
  const idx = cart.findIndex(i => i.name === product.name && i.variant === product.variant);
  if (idx > -1) cart[idx].quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart(cart);
  updateCartCount();
  showMiniToast('🛒 ' + product.name + ' added to cart!');
}

function updateCartCount() {
  const count = getCart().reduce((s, i) => s + i.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ---- WISHLIST ----
function getWishlist() { return JSON.parse(localStorage.getItem('wishlist')) || []; }
function saveWishlist(l) { localStorage.setItem('wishlist', JSON.stringify(l)); }

function addToWishlist(product) {
  let list = getWishlist();
  const idx = list.findIndex(i => i.name === product.name);
  if (idx > -1) {
    list.splice(idx, 1);
    saveWishlist(list);
    updateWishlistCount();
    showMiniToast('💔 ' + product.name + ' removed from wishlist');
    return false;
  }
  list.push({ ...product });
  saveWishlist(list);
  updateWishlistCount();
  showMiniToast('❤️ ' + product.name + ' added to wishlist!');
  return true;
}

function isInWishlist(name) { return getWishlist().some(i => i.name === name); }

function updateWishlistCount() {
  const count = getWishlist().length;
  document.querySelectorAll('.wishlist-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ---- SEARCH ----
const ALL_PRODUCTS = [
  { name: "Cozy Winter Sweater", category: "clothing", price: 18.00, section: "clothing-section" },
  { name: "Grey Hoodie", category: "clothing", price: 18.00, section: "clothing-section" },
  { name: "Premium Dog Food", category: "food", price: 24.99, section: "food-section" },
  { name: "Cat Kibble Delight", category: "food", price: 19.99, section: "food-section" },
  { name: "Bird Seed Mix", category: "food", price: 12.99, section: "food-section" },
  { name: "Flea & Tick Treatment", category: "medication", price: 34.99, section: "medication-section" },
  { name: "Vitamin Supplement", category: "medication", price: 22.99, section: "medication-section" },
  { name: "Deworming Tablets", category: "medication", price: 15.99, section: "medication-section" },
  { name: "Chew Toy Rope", category: "toys", price: 9.99, section: "toys-section" },
  { name: "Squeaky Ball", category: "toys", price: 7.99, section: "toys-section" },
];

function handleGlobalSearch(q) {
  const dd = document.getElementById('search-dropdown');
  if (!dd) return;
  if (!q.trim()) { dd.style.display = 'none'; return; }
  const lower = q.toLowerCase();
  const iconMap = { food:'bowl-food', clothing:'shirt', medication:'capsules', toys:'paw' };
  const results = ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(lower) || p.category.includes(lower));
  dd.innerHTML = results.length === 0
    ? `<div class="search-no-results"><i class="fa-solid fa-magnifying-glass"></i> No results for "<strong>${q}</strong>"</div>`
    : results.map(p => `<div class="search-result-item" onclick="window.location.href='index.html#${p.section}'">
        <i class="fa-solid fa-${iconMap[p.category]||'tag'}"></i>
        <div><span class="search-result-name">${p.name}</span><span class="search-result-cat">${p.category}</span></div>
        <span class="search-result-price">$${p.price.toFixed(2)}</span>
      </div>`).join('');
  dd.style.display = 'block';
}

function triggerSearch() {
  const inp = document.getElementById('global-search');
  if (inp && inp.value.trim()) handleGlobalSearch(inp.value);
}

function navigateTo(url) { window.location.href = url; }

// ---- MINI TOAST ----
function showMiniToast(msg) {
  const old = document.querySelector('.mini-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'mini-toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2600);
}

document.addEventListener('DOMContentLoaded', injectLayout);
