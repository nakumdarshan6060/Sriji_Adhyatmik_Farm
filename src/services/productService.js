// Product service - Handles product-related operations
import { apiData } from './api';

export const productService = {
  getAllProducts: () => apiData.products,

  getProductById: (id) => apiData.products.find((p) => p.id === Number(id)),

  getCategories: () => apiData.categories,

  getCategoryLabel: (categoryKey) =>
    apiData.categories.find((c) => c.key === categoryKey)?.label ?? categoryKey,

  getProductsByCategory: (categoryKey) => {
    const category = apiData.categories.find((c) => c.key === categoryKey);
    const matchLabel = category ? category.label : categoryKey;
    return apiData.products.filter(
      (p) =>
        p.category === categoryKey ||
        p.category === matchLabel ||
        (categoryKey === 'beans' && p.category === 'Food')
    );
  },

  searchProducts: (query) =>
    apiData.products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),

  filterProducts: (query, categoryKey) => {
    let filtered = apiData.products;

    if (query) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    }

    if (categoryKey && categoryKey !== 'all') {
      const category = apiData.categories.find((c) => c.key === categoryKey);
      const matchLabel = category ? category.label : categoryKey;
      filtered = filtered.filter(
        (p) =>
          p.category === categoryKey ||
          p.category === matchLabel ||
          (categoryKey === 'beans' && p.category === 'Food')
      );
    }

    return filtered;
  },
};
