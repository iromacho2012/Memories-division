// js/products.js

async function fetchAndRenderProducts() {
  try {
    const response = await fetch('products.json');
    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    document.getElementById('productsGrid').innerHTML = 'No se pudieron cargar los productos.';
    console.error('Error cargando productos:', error);
  }
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';
  products.forEach(product => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
      </div>
    `;
  });
}

// Ejecuta esto cuando cargue la página principal
if (window.location.pathname.endsWith('index.html') || window.location.pathname === "/") {
  fetchAndRenderProducts();
}
