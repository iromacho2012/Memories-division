// cart.js — manejo de carrito

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartContainer = document.getElementById('cartContainer');
const cartTotalEl = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// --- Renderizar carrito ---
function renderCart() {
  cartContainer.innerHTML = '';
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalEl.textContent = '€0.00';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
            <div class="cart-img"><img src="${item.image}" alt="${item.name}"></div>
            <div class="cart-details">
                <h3>${item.name}</h3>
                <p>€${item.price.toFixed(2)} x ${item.quantity}</p>
                <p>Subtotal: €${(item.price * item.quantity).toFixed(2)}</p>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    cartContainer.appendChild(div);
  });

  updateCartTotal();
}

// --- Actualizar total ---
function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalEl.textContent = `€${total.toFixed(2)}`;
}

// --- Eliminar producto individual ---
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// --- Vaciar carrito ---
clearCartBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear the cart?')) {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }
});

// --- Checkout simple ---
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert('Thank you for your purchase!');
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
});

// --- Contador de carrito en navbar ---
function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = totalItems;
  }
}

// --- Inicialización ---
renderCart();
updateCartCount();
