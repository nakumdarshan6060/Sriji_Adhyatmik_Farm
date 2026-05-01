import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { currency } from '../utils/helpers';

export function AdminDashboard() {
  const { users } = useAuth();

  const userCount = users.length;
  const allCarts = users.flatMap((user) => user.cart || []);
  const allOrders = users.flatMap((user) => user.orders || []);
  const totalCartItems = allCarts.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartValue = allCarts.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalOrdersPlaced = allOrders.length;
  const totalOrderItems = allOrders.reduce((acc, order) => acc + order.items.reduce((sum, item) => sum + item.quantity, 0), 0);
  const totalOrdersValue = allOrders.reduce((total, order) => total + order.total, 0);

  return (
    <div className="stack">
      <div className="section-heading">
        <h1>Admin Dashboard</h1>
        <p>Overview of all registered users and their cart activity.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Registered users</span>
          <strong>{userCount}</strong>
        </div>

        <div className="stat-card">
          <span>Total Orders</span>
          <strong>{totalOrdersPlaced}</strong>
        </div>

        <div className="stat-card">
          <span>Total Order Items</span>
          <strong>{totalOrderItems}</strong>
        </div>
        
        <div className="stat-card">
          <span>Total Orders Value</span>
          <strong>{currency(totalOrdersValue)}</strong>
        </div>
      </div>

      <div className="admin-grid" style={{ gridTemplateColumns: '1fr' }}>
        <section className="admin-panel">
          <h2>Users & Cart Details</h2>
          <div className="table-list">
            {users.map((user) => {
              const userCart = user.cart || [];
              const userCartValue = userCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
              const userOrders = user.orders || [];

              return (
                <div key={user.email} className="detail-card" style={{ marginBottom: '1rem', border: '1px solid var(--color-border)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <h3 style={{ margin: 0 }}>{user.name}</h3>
                      <span className="pill" style={{ marginTop: '0.5rem' }}>{user.role}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{user.email}</p>
                      <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{user.mobile}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Address</strong>
                      <span style={{ color: 'var(--color-text-muted)' }}>{user.fullAddress || 'N/A'}</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Gender</strong>
                      <span style={{ color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{user.gender || 'N/A'}</span>
                    </div>
                  </div>

                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.75rem' }}>Cart Details ({userCart.length} items - {currency(userCartValue)})</strong>
                    {userCart.length > 0 ? (
                      <div className="table-list">
                        {userCart.map((item) => (
                          <div key={item.id} className="cart-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                            <img 
                              src={item.image?.startsWith('http') ? item.image : `${process.env.PUBLIC_URL || ''}${item.image}`} 
                              alt={item.name} 
                              style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `${process.env.PUBLIC_URL || ''}/logo192.png`; }}
                            />
                            <div style={{ flex: 1 }}>
                              <strong style={{ display: 'block' }}>{item.name}</strong>
                              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{item.category}</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{item.quantity} x {currency(item.price)}</span>
                              <strong>{currency(item.quantity * item.price)}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-state" style={{ padding: '1rem', textAlign: 'center' }}>No items in cart</div>
                    )}
                  </div>

                  <div style={{ marginTop: '1.5rem' }}>
                    <strong style={{ display: 'block', marginBottom: '0.75rem' }}>Past Orders ({userOrders.length})</strong>
                    {userOrders.length > 0 ? (
                      <div className="stack" style={{ gap: '1rem' }}>
                        {userOrders.slice().reverse().map(order => (
                          <div key={order.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
                              <strong>Order #{order.id.slice(-6)}</strong>
                              <span style={{ color: 'var(--color-text-muted)' }}>{new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0.5rem 0' }}>
                              {order.items.map(item => (
                                <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                                  <span>{item.quantity}x {item.name}</span>
                                  <span>{currency(item.price * item.quantity)}</span>
                                </li>
                              ))}
                            </ul>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.95rem' }}>
                              <span>Total</span>
                              <span>{currency(order.total)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-state" style={{ padding: '1rem', textAlign: 'center' }}>No past orders</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
