// Storage utilities
export const STORAGE_KEYS = {
  users: 'agromart-users',
  session: 'agromart-session',
  cart: 'agromart-cart',
  orders: 'agromart-orders',
};

export function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

// Formatting utilities
export function currency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function categoryLabel(categories, key) {
  return categories.find((category) => category.key === key)?.label ?? key;
}
