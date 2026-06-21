// Checkout Logic
document.addEventListener('DOMContentLoaded', () => {
  const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
  
  if(cart.length === 0) {
    alert("Your cart is empty! Redirecting to home.");
    window.location.href = "index.html";
    return;
  }

  renderOrderSummary(cart);

  const checkoutForm = document.getElementById('checkout-form');
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show Toast
    const toastEl = document.getElementById('toast');
    toastEl.textContent = "Order placed successfully! Thank you.";
    toastEl.classList.add('show');
    
    // Clear Cart
    localStorage.removeItem('luxury_cart');
    
    setTimeout(() => {
      window.location.href = "index.html";
    }, 2500);
  });
});

function renderOrderSummary(cart) {
  const itemsContainer = document.getElementById('checkout-items');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const totalEl = document.getElementById('checkout-total');

  itemsContainer.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="checkout-item-info">
        <h4>${item.name}</h4>
        <p>Qty: ${item.qty}</p>
      </div>
      <div class="checkout-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  subtotalEl.textContent = `₹${total.toLocaleString()}`;
  totalEl.textContent = `₹${total.toLocaleString()}`;
}
