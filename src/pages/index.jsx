import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { PrivateRoute, AdminRoute } from '../components/PrivateRoute';
import { HomePage } from './Home';
import { ProductsPage } from './Products';
import { ProductDetailsPage } from './ProductDetails';
import { CategoryPage } from './CategoryPage';
import { CartPage } from './Cart';
import { LoginPage } from './Login';
import { RegisterPage } from './Register';
import { ProfilePage } from './Profile';
import { AdminDashboard } from './AdminDashboard';
import { ContactPage } from './Contact';
import { AboutPage } from './About';
import { NotFoundPage } from './NotFound';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="category/:name" element={<CategoryPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route
          path="cart"
          element={
            <PrivateRoute>
              <CartPage />
            </PrivateRoute>
          }
        />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route
          path="profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />
        <Route
          path="admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
