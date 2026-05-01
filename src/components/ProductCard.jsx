import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { currency, categoryLabel } from '../utils/helpers';
import { apiData } from '../services/api';

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const imageSrc = product.image?.startsWith('http')
    ? product.image
    : `${process.env.PUBLIC_URL || ''}${product.image}`;

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = `${process.env.PUBLIC_URL || ''}/logo192.png`;
          }}
        />
      </div>
      <span className="pill">{categoryLabel(apiData.categories, product.category)}</span>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price-line">
        <strong>{currency(product.price)}</strong>
        <span>per {product.unit}</span>
      </div>
      <div className="card-actions">
        <Link className="ghost-button" to={`/products/${product.id}`}>
          Details
        </Link>
        <button type="button" className="primary-button" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
