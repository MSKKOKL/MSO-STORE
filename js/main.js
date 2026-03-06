// Core UI Logic and Layout Generators

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  updateCartBadge();
});

// Render the main header
function renderHeader() {
  const headerHTML = `
    <header class="site-header">
      <div class="container header-container">
        <a href="index.html" class="logo">
          <i class="fa-solid fa-store" style="color: var(--secondary-color);"></i>
          MSO<span>STORE</span>
        </a>
        <nav>
          <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="shop.html">Shop All</a></li>
            <li><a href="categories.html">Categories</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <a href="#" class="icon-btn search-trigger"><i class="fa-solid fa-magnifying-glass"></i></a>
          <a href="auth.html" class="icon-btn auth-trigger"><i class="fa-regular fa-user"></i></a>
          <a href="wishlist.html" class="icon-btn wishlist-trigger"><i class="fa-regular fa-heart"></i></a>
          <a href="cart.html" class="icon-btn cart-trigger">
            <i class="fa-solid fa-cart-shopping"></i>
            <span class="badge" id="cart-badge">0</span>
          </a>
        </div>
      </div>
    </header>
  `;
  
  // Insert exactly at the top of the body
  document.body.insertAdjacentHTML('afterbegin', headerHTML);

  // Check Auth for Admin Link
  const user = db.getAuth();
  if (user && user.email === 'muhammedsaead48@gmail.com') {
    const nav = document.querySelector('.nav-links');
    if (nav) {
      nav.insertAdjacentHTML('beforeend', '<li><a href="admin.html" style="color: var(--danger); font-weight:700;">Admin Dash</a></li>');
    }
  }
}

// Render the main footer
function renderFooter() {
  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h3>MSO STORE</h3>
            <p>Your premium destination for the best products at the best prices. We deliver quality directly to your doorstep.</p>
            <div class="social-links">
              <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#"><i class="fa-brands fa-instagram"></i></a>
              <a href="#"><i class="fa-brands fa-twitter"></i></a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Quick Links</h3>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="shop.html">All Products</a></li>
              <li><a href="categories.html">Categories</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>Customer Service</h3>
            <ul class="footer-links">
              <li><a href="about.html">About MSO STORE</a></li>
              <li><a href="privacy.html">Privacy Policy</a></li>
              <li><a href="terms.html">Terms & Conditions</a></li>
              <li><a href="auth.html">My Account</a></li>
              <li><a href="admin.html" style="color: var(--secondary-color); font-weight: 600;">Admin Portal</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>Contact Info</h3>
            <p><i class="fa-solid fa-envelope" style="margin-right: 8px;"></i> muhammedsaead48@gmail.com</p>
            <p><i class="fa-solid fa-location-dot" style="margin-right: 8px;"></i> Global Shipping Available</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} MSO STORE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// Update Cart Badge globally
function updateCartBadge() {
  const cart = db.getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

// Global Add to Cart function (Async)
function addToCart(productId, quantity = 1) {
  db.getProductsAsync((products) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = db.getCart();
    const existingItemIndex = cart.findIndex(item => item.id === productId);

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }

    db.saveCart(cart);
    updateCartBadge();
    alert(product.name + ' added to cart!');
  });
}

// Global Rating display generator
function generateRatingHTML(rating, reviewsCount) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  let html = '<div class="product-rating">';
  for (let i = 0; i < fullStars; i++) html += '<i class="fa-solid fa-star"></i>';
  if (halfStar) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = 0; i < emptyStars; i++) html += '<i class="fa-regular fa-star"></i>';
  
  if (reviewsCount !== undefined) {
    html += `<span style="color: var(--text-muted); margin-left: 4px;">(${reviewsCount})</span>`;
  }
  html += '</div>';
  return html;
}
