import { useState } from 'react';
import CatalogControls, { defaultFilters } from '../components/CatalogControls';
import CatalogStatus from '../components/CatalogStatus';
import ProductList from '../components/ProductList';
import { categoriesOf, filterProducts } from '../utils/shop';

export default function CatalogPage({ products, status, onRetry, quantities, onAdd }) {
  const [filters, setFilters] = useState(defaultFilters);
  const visible = filterProducts(products, filters);

  return (
    <>
      <h1>Каталог</h1>
      <CatalogStatus status={status} onRetry={onRetry} />
      {status === 'ready' && (
        <>
          <CatalogControls filters={filters} categories={categoriesOf(products)} onChange={setFilters} />
          <p className="status" role="status">
            {visible.length ? `Найдено товаров: ${visible.length}` : 'Товары не найдены. Измените условия поиска.'}
          </p>
          <ProductList products={visible} quantities={quantities} onAdd={onAdd} />
        </>
      )}
    </>
  );
}
