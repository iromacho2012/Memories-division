// products.js - loads products list from /data/products.json
async function fetchProducts() {
  try {
    const res = await fetch('data/products.json');
    if (!res.ok) throw new Error('Failed to load products.json');
    const data = await res.json();
    return data;
  } catch (e) {
    console.error(e);
    return [];
  }
}