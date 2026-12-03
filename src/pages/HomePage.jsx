import { Link } from 'react-router-dom';
import CatalogStatus from '../components/CatalogStatus';
import ProductList from '../components/ProductList';

export default function HomePage({ products, status, onRetry, quantities, onAdd }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Уют начинается дома</h1>
          <p>Товары для дома, кухни и небольших поездок.</p>
          <Link className="button" to="/catalog">Открыть каталог</Link>
        </div>
        <img src="images/hero.jpg" alt="" width="620" height="460" />
      </section>
      <section className="section" aria-labelledby="popular-title">
        <div className="section-heading">
          <h2 id="popular-title">Популярные товары</h2>
          <Link to="/catalog">Весь каталог</Link>
        </div>
        <CatalogStatus status={status} onRetry={onRetry} />
        {status === 'ready' && (
          products.length
            ? <ProductList products={products.slice(0, 3)} quantities={quantities} onAdd={onAdd} />
            : <p className="muted">Каталог пока пуст.</p>
        )}
      </section>
    </>
  );
}
