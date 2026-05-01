import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { currency, categoryLabel } from '../utils/helpers';
import { productService } from '../services/productService';
import { apiData } from '../services/api';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = productService.getProductById(id);
  const imageSrc = product?.image?.startsWith('http')
    ? product.image
    : `${process.env.PUBLIC_URL || ''}${product?.image ?? ''}`;

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="detail-grid">
      <section className="detail-card">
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
        <span className="eyebrow">{categoryLabel(apiData.categories, product.category)}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div className="price-line">
          <strong>{currency(product.price)}</strong>
          <span>per {product.unit}</span>
        </div>
        <div className="detail-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              addToCart(product);
              navigate('/cart');
            }}
          >
            Add to Cart
          </button>
          <Link className="ghost-button" to={`/category/${product.category}`}>
            View Category
          </Link>
        </div>
      </section>

      <aside className="detail-card detail-side">
        <div>
          <span>Rating</span>
          <strong>{product.rating} / 5</strong>
        </div>
        <div>
          <span>Stock</span>
          <strong>{product.stock}</strong>
        </div>
        <div>
          <span>Product ID</span>
          <strong>#{product.id}</strong>
        </div>
      </aside>
    </div>
  );
}
