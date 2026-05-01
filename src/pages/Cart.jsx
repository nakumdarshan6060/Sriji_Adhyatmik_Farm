import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { currency, categoryLabel } from '../utils/helpers';
import { apiData } from '../services/api';

export function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, checkout } = useCart();
  const navigate = useNavigate();
  const [orderSuccess, setOrderSuccess] = useState(false);

  const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (checkout()) {
      setOrderSuccess(true);
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    }
  };

  return (
    <div className="stack">
      <div className="section-heading">
        <h1>Your Cart</h1>
        <p>Review selected products before checkout.</p>
      </div>

      {orderSuccess && (
        <div className="alert success" style={{ padding: '1rem', backgroundColor: '#e6fffa', color: '#234e52', borderRadius: '8px', border: '1px solid #b2f5ea', marginBottom: '1rem' }}>
          <strong>Order placed successfully!</strong> Redirecting to your profile...
        </div>
      )}

      {items.length ? (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <article key={item.id} className="cart-item">
                <div>
                  <h3>{item.name}</h3>
                  <p>{categoryLabel(apiData.categories, item.category)}</p>
                  <strong>{currency(item.price)}</strong>
                </div>
                <div className="cart-controls">
                  <label className="quantity-control">
                    <span>Qty</span>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                    />
                  </label>
                  <button type="button" className="ghost-button" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="summary-card">
            <h2>Order Summary</h2>
            <div>
              <span>Total items</span>
              <strong>{items.reduce((total, item) => total + item.quantity, 0)}</strong>
            </div>
            <div>
              <span>Total amount</span>
              <strong>{currency(cartTotal)}</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
              <button type="button" className="primary-button" onClick={handleCheckout}>
                Place Order
              </button>
              <button type="button" className="ghost-button" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          Your cart is empty. Add products from the catalog to continue.
        </div>
      )}
    </div>
  );
}
