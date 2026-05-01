import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/productService';

export function ProductsPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = productService.getCategories();
  const filteredProducts = productService.filterProducts(query, selectedCategory === 'all' ? null : selectedCategory);

  return (
    <div className="stack">
      <div className="section-heading">
        <h1>Product Listing</h1>
        <p>Search and filter the mock catalog by category.</p>
      </div>

      <div className="toolbar">
        <label className="input-group">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
          />
        </label>

        <label className="input-group">
          <span>Category</span>
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.key} value={category.key}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      
      <div className="product-grid">
        {filteredProducts.length ? (
          filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
        ) : (
          <div className="empty-state">No products match your search.</div>
        )}
      </div>
    </div>
  );
}
