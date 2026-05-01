import { Navigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/productService';

export function CategoryPage() {
  const { name } = useParams();
  const category = productService.getCategories().find((item) => item.key === name);
  const categoryProducts = productService.getProductsByCategory(name);

  if (!category) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="stack">
      <div className="section-heading">
        <h1>{category.label}</h1>
        <p>{category.description}</p>
      </div>
      <div className="product-grid">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
