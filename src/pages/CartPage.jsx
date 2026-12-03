import { Link } from 'react-router-dom';
import CatalogStatus from '../components/CatalogStatus';
import PromoForm from '../components/PromoForm';
import { productUrl } from '../components/ProductCard';
import { formatPrice, MAX_QUANTITY } from '../utils/shop';

export default function CartPage({ cart, status, onRetry, onQuantity, promo, onPromo }) {
  return (
    <>
      <h1>Корзина</h1>
      <CatalogStatus status={status} onRetry={onRetry} />
      {status === 'ready' && (
        cart.items.length ? (
          <div className="checkout">
            <section className="panel" aria-label="Товары в корзине">
              {cart.items.map(({ product, quantity, subtotal }) => (
                <article className="cart-row" key={product.id}>
                  <img src={product.image} alt="" width="68" height="58" />
                  <div><Link to={productUrl(product)}>{product.title}</Link><p>{formatPrice(subtotal)}</p></div>
                  <div className="quantity">
                    <button className="button secondary" type="button" aria-label={`Уменьшить количество · ${product.title}`}
                      onClick={() => onQuantity(product.id, quantity - 1)}>−</button>
                    <output aria-label="Количество">{quantity}</output>
                    <button className="button secondary" type="button" aria-label={`Увеличить количество · ${product.title}`}
                      disabled={quantity >= MAX_QUANTITY} onClick={() => onQuantity(product.id, quantity + 1)}>+</button>
                    <button className="button secondary" type="button" aria-label={`Удалить · ${product.title}`}
                      onClick={() => onQuantity(product.id, 0)}>Удалить</button>
                  </div>
                </article>
              ))}
            </section>
            <section className="panel stack">
              <h2>Итого</h2>
              <p>Товаров: {cart.count}</p>
              {cart.discount > 0 && <p>Скидка: {formatPrice(cart.discount)}</p>}
              <p className="price">{formatPrice(cart.total)}</p>
              <PromoForm promo={promo} onPromo={onPromo} />
              <Link className="button" to="/order">Оформить заявку</Link>
            </section>
          </div>
        ) : <div className="panel stack"><p>Корзина пуста.</p><Link to="/catalog">Перейти в каталог</Link></div>
      )}
    </>
  );
}
