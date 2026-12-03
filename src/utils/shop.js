const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export const formatPrice = (price) => money.format(price);
export const categoriesOf = (products) =>
  [...new Set(products.map((product) => product.category))].sort((a, b) => a.localeCompare(b, 'ru'));

export function filterProducts(products, { query, category, sort }) {
  const title = query.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const matches = products.filter((product) =>
    product.title.toLocaleLowerCase('ru').replaceAll('ё', 'е').includes(title) &&
    (!category || product.category === category)
  );

  if (sort === 'price-asc') matches.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') matches.sort((a, b) => b.price - a.price);
  if (sort === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return matches;
}

export const MAX_QUANTITY = 99;
export const PROMO_CODE = 'RYADOM10';

export function quantityOf(cart, id) {
  const quantity = cart?.[id];
  return Number.isInteger(quantity) && quantity > 0 ? Math.min(quantity, MAX_QUANTITY) : 0;
}

export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Корзина и форма продолжают работать в текущей вкладке.
  }
}

export function setQuantity(cart, id, quantity) {
  const next = { ...cart };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, MAX_QUANTITY);
  return next;
}

export function cartDetails(cart, products, promo = '') {
  const items = products.flatMap((product) => {
    const quantity = quantityOf(cart, product.id);
    if (!product.isAvailable || !quantity) return [];
    return [{ product, quantity, subtotal: product.price * quantity }];
  });
  const summary = items.reduce((result, item) => {
    result.count += item.quantity;
    result.subtotal += item.subtotal;
    return result;
  }, { items, count: 0, subtotal: 0 });
  const discount = promo === PROMO_CODE ? Math.round(summary.subtotal / 10) : 0;
  return { ...summary, discount, total: summary.subtotal - discount };
}
