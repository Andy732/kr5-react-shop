import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { getProducts } from './api/productsApi';
import Header from './components/Header';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';
import { cartDetails, quantityOf, readStorage, saveStorage, setQuantity } from './utils/shop';

const cartKey = 'dom-ryadom-kr5-cart';
const promoKey = 'dom-ryadom-kr5-promo';
const titles = { '/': 'Главная', '/catalog': 'Каталог', '/cart': 'Корзина', '/order': 'Заявка' };

export default function App() {
  const [quantities, setQuantities] = useState(() => readStorage(cartKey, {}));
  const [promo, setPromo] = useState(() => readStorage(promoKey, ''));
  const [catalog, setCatalog] = useState({ status: 'loading', products: [] });
  const [loadAttempt, setLoadAttempt] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const controller = new AbortController();
    getProducts({ signal: controller.signal }).then((products) => {
      if (!controller.signal.aborted) setCatalog({ status: 'ready', products });
    }).catch(() => {
      if (!controller.signal.aborted) setCatalog({ status: 'error', products: [] });
    });
    return () => controller.abort();
  }, [loadAttempt]);

  useEffect(() => { saveStorage(cartKey, quantities); }, [quantities]);
  useEffect(() => { saveStorage(promoKey, promo); }, [promo]);
  useEffect(() => {
    const title = titles[pathname] || (/^\/catalog\/[^/]+\/?$/.test(pathname) ? 'Товар' : 'Страница не найдена');
    document.title = `${title} — Дом рядом`;
    window.scrollTo(0, 0);
  }, [pathname]);

  function retry() {
    setCatalog({ status: 'loading', products: [] });
    setLoadAttempt((attempt) => attempt + 1);
  }

  function add(id) {
    setQuantities((current) => setQuantity(current, id, quantityOf(current, id) + 1));
  }

  function changeQuantity(id, quantity) {
    setQuantities((current) => setQuantity(current, id, quantity));
  }

  const cart = cartDetails(quantities, catalog.products, promo);
  const shared = { ...catalog, onRetry: retry };
  const shop = { ...shared, quantities, onAdd: add };

  return (
    <>
      <Header count={cart.count} />
      <main className="shell" id="content">
        <Routes>
          <Route path="/" element={<HomePage {...shop} />} />
          <Route path="/catalog" element={<CatalogPage {...shop} />} />
          <Route path="/catalog/:productId" element={<ProductPage {...shop} />} />
          <Route path="/cart" element={<CartPage {...shared} cart={cart} onQuantity={changeQuantity} promo={promo} onPromo={setPromo} />} />
          <Route path="/order" element={<OrderPage {...shared} cart={cart} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer"><div className="shell">Дом рядом · учебный магазин</div></footer>
    </>
  );
}
