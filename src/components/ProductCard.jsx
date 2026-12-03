import { Button, Card } from '@mui/material';
import { Link } from 'react-router-dom';
import { formatPrice, MAX_QUANTITY } from '../utils/shop';

export const productUrl = (product) => `/catalog/${encodeURIComponent(product.id)}`;

export function BuyButton({ product, quantity, onAdd }) {
  const limit = quantity >= MAX_QUANTITY;
  let label = 'В корзину';
  if (!product.isAvailable) label = 'Нет в наличии';
  else if (limit) label = 'Достигнут лимит';
  else if (quantity > 0) label = `В корзине: ${quantity}`;

  return (
    <Button variant="contained" disableElevation disabled={!product.isAvailable || limit}
      aria-label={`${label} · ${product.title}`} onClick={() => onAdd(product.id)}>
      {label}
    </Button>
  );
}

export default function ProductCard({ product, quantity, onAdd }) {
  return (
    <Card component="article" className="product-card" elevation={0} sx={{ borderRadius: 2 }}>
      <img src={product.image} alt={product.title} width="480" height="360" loading="lazy" />
      <div className="card-body">
        <p className="muted">{product.category}</p>
        <h3><Link to={productUrl(product)}>{product.title}</Link></h3>
        <p>{product.description}</p>
        <div className="card-bottom">
          <span className="price">{formatPrice(product.price)}</span>
          <BuyButton product={product} quantity={quantity} onAdd={onAdd} />
        </div>
      </div>
    </Card>
  );
}
