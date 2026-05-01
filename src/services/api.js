// Mock API service - Centralized configuration for future backend integration
// This acts as a facade layer for all API calls

import products from '../data/products.json';
import userData from '../data/users.json';
import ordersData from '../data/orders.json';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/helpers';

const { categories, defaultUsers, adminCredentials } = userData;

const getStoredUsers = () => readStorage(STORAGE_KEYS.users, defaultUsers);
const getStoredOrders = () => readStorage(STORAGE_KEYS.orders, ordersData);

const persistUsers = (users) => {
  writeStorage(STORAGE_KEYS.users, users);
  return users;
};

const persistOrders = (orders) => {
  writeStorage(STORAGE_KEYS.orders, orders);
  return orders;
};

export const mockAPI = {
  // Product endpoints
  getProducts: () => Promise.resolve(products),
  getProductById: (id) => Promise.resolve(products.find((p) => p.id === Number(id))),
  getCategories: () => Promise.resolve(categories),
  getProductsByCategory: (category) =>
    Promise.resolve(products.filter((p) => p.category === category)),

  // User endpoints
  getDefaultUsers: () => Promise.resolve(getStoredUsers()),
  getAdminCredentials: () => Promise.resolve(adminCredentials),
  saveUsers: (users) => Promise.resolve(persistUsers(users)),
  addUser: (user) => Promise.resolve(persistUsers([...getStoredUsers(), user])),

  // Order endpoints
  getOrders: () => Promise.resolve(getStoredOrders()),
  saveOrder: (order) => Promise.resolve(persistOrders([...getStoredOrders(), order])),
};

// Direct exports for backward compatibility
export const apiData = {
  categories,
  products,
  defaultUsers: getStoredUsers(),
  adminCredentials,
  orders: getStoredOrders(),
};

export { persistUsers, persistOrders, getStoredOrders };
