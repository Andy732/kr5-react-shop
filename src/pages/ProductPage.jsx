import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import CatalogStatus from '../components/CatalogStatus';
import { BuyButton } from '../components/ProductCard';
import { formatPrice } from '../utils/shop';

function ProductDetails({ product, quantity, onAdd }) {
  useEffect(() => {
    document.title = `${product.title} — Дом рядом`;
  }, [product.title]);

  return (
    <section className="product-layout">
      <img className="product-photo" src={product.image} alt={product.title} width="480" height="360" />
      <div className="stack">
        <p className="muted">{product.category}</p>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="muted">{product.details}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <BuyButton product={product} quantity={quantity} onAdd={onAdd} />
      </div>
    </section>
  );
}

export default function ProductPage({ products, status, onRetry, quantities, onAdd }) {
  const { productId } = useParams();
  const [selection, setSelection] = useState(null);

  useEffect(() => {
    if (status !== 'ready') return;
    let active = true;
    getProductById(productId, { products }).then((product) => {
      if (active) setSelection({ id: productId, product });
    });
    return () => { active = false; };
  }, [productId, products, status]);

  return (
    <div className="stack">
      <Link to="/catalog">Каталог</Link>
      {status !== 'ready' && <h1>Товар</h1>}
      <CatalogStatus status={status} onRetry={onRetry} />
      {status === 'ready' && selection?.id === productId && (
        selection.product
          ? <ProductDetails product={selection.product} quantity={quantities[productId]} onAdd={onAdd} />
          : <><h1>Товар не найден</h1><p>Выберите товар в каталоге.</p></>
      )}
    </div>
  );
}
