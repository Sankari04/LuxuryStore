// Global State
let cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];

// DOM Elements
const cartToggle = document.getElementById('cart-toggle');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const toastEl = document.getElementById('toast');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initInteractions();
  initScrollAnimations();
  updateCartUI();
});

function initInteractions() {
  // Details Toggle
  const detailButtons = document.querySelectorAll('.details-btn');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const extraDetails = this.parentElement.previousElementSibling;
      if (extraDetails.classList.contains('open')) {
        extraDetails.classList.remove('open');
        this.textContent = 'View Details';
      } else {
        extraDetails.classList.add('open');
        this.textContent = 'Hide Details';
      }
    });
  });

  // Add to Cart Buttons
  const addToCartButtons = document.querySelectorAll('.cart-btn');
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = parseInt(card.dataset.price);
      const img = card.dataset.img;
      
      addToCart({ id, name, price, img });
      showToast(`${name} added to cart!`);
    });
  });

  // Cart Drawer Toggles
  if(cartToggle) cartToggle.addEventListener('click', openCart);
  if(closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if(cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Checkout Button
  const checkoutBtn = document.getElementById('go-to-checkout');
  if(checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if(cart.length === 0) {
        showToast("Your cart is empty!");
        return;
      }
      window.location.href = 'checkout.html';
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  if(contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent successfully!");
      contactForm.reset();
    });
  }
}

// Cart Functions
function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  
  // Button animation
  cartToggle.style.transform = 'scale(1.1)';
  setTimeout(() => cartToggle.style.transform = 'scale(1)', 200);
}

window.updateQty = function(id, change) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
  }
}

function updateCartUI() {
  // Update count
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalItems;

  // Update total price
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  cartTotalPriceEl.textContent = `₹${totalPrice.toLocaleString()}`;

  // Render items
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart-msg" style="text-align: center; color: var(--color-text-muted); margin-top: 50px;">Your cart is empty.</p>';
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
        <div class="cart-item-qty">
          <div class="qty-btn" onclick="updateQty('${item.id}', -1)">-</div>
          <span>${item.qty}</span>
          <div class="qty-btn" onclick="updateQty('${item.id}', 1)">+</div>
        </div>
      </div>
    </div>
  `).join('');

  localStorage.setItem('luxury_cart', JSON.stringify(cart));
}

function openCart() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Toast Notification
let toastTimeout;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}