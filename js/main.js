// main.js — dinámico para Memories Division

let products = []; // productos cargados desde JSON
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const genderFilter = document.getElementById('genderFilter');
const ageFilter = document.getElementById('ageFilter');
const resetBtn = document.getElementById('resetBtn');
const cartCount = document.getElementById('cartCount');

// --- Cargar productos desde JSON ---
fetch('data/products.json')
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts(products);
    updateCartCount();
  })
  .catch(err => console.error('Error cargando productos:', err));

// --- Renderizar productos ---
function renderProducts(list = products) {
  productsGrid.innerHTML = '';
  list.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
            <div class="img"><img src="${product.image}" alt="${product.name}"></div>
            <h3 class="title">${product.name}</h3>
            <div class="meta">
                <span>${product.category}</span>
                <span class="price">€${product.price.toFixed(2)}</span>
            </div>
            <div class="actions">
                <button class="add" onclick="addToCart(${product.id})">Add</button>
                <button class="view" onclick="viewProduct(${product.id})">View</button>
            </div>
        `;
    productsGrid.appendChild(card);
  });
}

// --- Filtrado y búsqueda ---
function filterAndSearchProducts() {
  let filtered = products;

  // filtros
  if (genderFilter.value !== 'all') filtered = filtered.filter(p => p.gender === genderFilter.value);
  if (ageFilter.value !== 'all') filtered = filtered.filter(p => p.age === ageFilter.value);

  // búsqueda
  const query = searchInput.value.toLowerCase();
  if (query) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  renderProducts(filtered);
}

// eventos filtros y buscador
genderFilter.addEventListener('change', filterAndSearchProducts);
ageFilter.addEventListener('change', filterAndSearchProducts);
searchInput.addEventListener('input', filterAndSearchProducts);
resetBtn.addEventListener('click', () => {
  genderFilter.value = 'all';
  ageFilter.value = 'all';
  searchInput.value = '';
  renderProducts(products);
});

// --- Ver producto ---
function viewProduct(id) {
  const product = products.find(p => p.id === id);
  if (product) {
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = 'product.html';
  } else {
    alert('Product not found');
  }
}

// --- Carrito ---
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = total;
}

// --- Footer dinámico ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- Cargar producto seleccionado en product.html ---
const productNameEl = document.getElementById('productName');
if (productNameEl) {
  const productData = JSON.parse(localStorage.getItem('selectedProduct'));
  if (productData) {
    document.getElementById('productImage').src = productData.image;
    document.getElementById('productName').textContent = productData.name;
    document.getElementById('productCategory').textContent = productData.category;
    document.getElementById('productPrice').textContent = `€${productData.price.toFixed(2)}`;
    document.getElementById('productDescription').textContent = productData.description;
  } else {
    document.body.innerHTML = '<h2>Product not selected</h2>';
  }
}
