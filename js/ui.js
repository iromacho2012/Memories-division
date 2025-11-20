// ui.js - rendering helpers
function formatPrice(v){ return '€' + Number(v).toFixed(2); }

function createProductCard(p){
  const div = document.createElement('div');
  div.className = 'card product-card';
  div.innerHTML = `
    <div class="img"><img src="${p.image}" alt="${p.name}"></div>
    <div>
      <div class="title">${p.name}</div>
      <div class="meta"><span class="price">${formatPrice(p.price)}</span><span class="cat">${p.category}</span></div>
    </div>
    <div class="actions">
      <button class="add" data-id="${p.id}">Add</button>
      <button class="view" data-id="${p.id}">View</button>
    </div>
  `;
  return div;
}

function renderGrid(list){
  const container = document.getElementById('productsGrid') || document.getElementById('products');
  if(!container) return;
  container.innerHTML='';
  list.forEach(p=>container.appendChild(createProductCard(p)));
}

function renderProductDetail(p){
  if(!p) return;
  document.getElementById('productImage').src = p.image || 'assets/img/default.jpg';
  document.getElementById('productName').textContent = p.name;
  document.getElementById('productCategory').textContent = p.category;
  document.getElementById('productPrice').textContent = formatPrice(p.price);
  document.getElementById('productDescription').textContent = p.description;
}

function updateCartCountUI(){
  const cart = getCart();
  const count = Object.values(cart).reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cart-count').forEach(el=>el.textContent = count);
}