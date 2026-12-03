// Для подключения сервера укажите VITE_PRODUCTS_API_URL (например, /api/products).
const endpoint = import.meta.env.VITE_PRODUCTS_API_URL?.trim() || `${import.meta.env.BASE_URL}products.json`;

function isProduct(product) {
  return product !== null && typeof product === 'object' &&
    ['id', 'title', 'category', 'description', 'details', 'image'].every(
      (key) => typeof product[key] === 'string' && product[key].trim().length > 0
    ) &&
    typeof product.isAvailable === 'boolean' &&
    Number.isFinite(product.price) && product.price >= 0;
}

export async function getProducts({ signal } = {}) {
  const response = await fetch(endpoint, { signal });
  if (!response.ok) throw new Error(`Каталог вернул HTTP ${response.status}.`);
  const products = await response.json();
  if (!Array.isArray(products) || !products.every(isProduct) ||
      new Set(products.map((product) => product.id)).size !== products.length) {
    throw new Error('Неверный формат каталога.');
  }
  return products;
}

export async function getProductById(productId, { signal, products } = {}) {
  const catalog = products ?? await getProducts({ signal });
  return catalog.find((product) => product.id === productId) ?? null;
}
