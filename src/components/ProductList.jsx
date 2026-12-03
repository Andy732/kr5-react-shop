import ProductCard from './ProductCard';

export default function ProductList({ products, quantities, onAdd }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} quantity={quantities[product.id]} onAdd={onAdd} />
      ))}
    </div>
  );
}
