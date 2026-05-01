import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { currency } from '../utils/helpers';

export function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    gender: user?.gender || '',
    fullAddress: user?.fullAddress || '',
    avatar: user?.avatar || ''
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      setForm({
        name: user?.name || '',
        mobile: user?.mobile || '',
        gender: user?.gender || '',
        fullAddress: user?.fullAddress || '',
        avatar: user?.avatar || ''
      });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(user.email, form);
    setIsEditing(false);
  };

  return (
    <section className="stack">
      <div className="section-heading">
        <h1>User Profile</h1>
        <p>Your account details saved in the app.</p>
      </div>

      <div className="detail-card">
        {user?.avatar && !isEditing && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <img src={user.avatar} alt="User Avatar" style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover' }} />
          </div>
        )}

        {!isEditing ? (
          <div className="table-list">
            <div className="table-row">
              <strong>Name</strong>
              <span>{user?.name || 'N/A'}</span>
              <span />
            </div>
            <div className="table-row">
              <strong>Email</strong>
              <span>{user?.email || 'N/A'}</span>
              <span />
            </div>
            <div className="table-row">
              <strong>Gender</strong>
              <span>{user?.gender || 'N/A'}</span>
              <span />
            </div>
            <div className="table-row">
              <strong>Mobile</strong>
              <span>{user?.mobile || 'N/A'}</span>
              <span />
            </div>
            <div className="table-row">
              <strong>Full Address</strong>
              <span>{user?.fullAddress || 'N/A'}</span>
              <span />
            </div>
            <div className="table-row">
              <strong>Role</strong>
              <span>{user?.role || 'user'}</span>
              <span />
            </div>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Select Avatar</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                {[
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=FunnyFarmer1&facialHair=beardMajestic&top=hat&mouth=smile&eyes=happy",
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=LazyFarmer&top=turban&eyes=squint&mouth=serious",
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=RichFarmer&top=hat&accessories=sunglasses&mouth=smile",
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=CoolKisan&top=hat&accessories=sunglasses&clothing=overall",
                  "https://api.dicebear.com/7.x/personas/svg?seed=FarmerBoss",
                  "https://api.dicebear.com/7.x/personas/svg?seed=VillageHero",
                  "https://api.dicebear.com/7.x/adventurer/svg?seed=DesiFarmer",
                  "https://api.dicebear.com/7.x/adventurer/svg?seed=FarmKing",
                  "https://api.dicebear.com/7.x/bottts/svg?seed=RobotFarmer",
                  "https://api.dicebear.com/7.x/thumbs/svg?seed=HappyKisan",
                  "https://api.dicebear.com/7.x/fun-emoji/svg?seed=FarmerLOL",
                ].map((avatarUrl, index) => (
                  <img
                    key={index}
                    src={avatarUrl}
                    alt={`Avatar option ${index + 1}`}
                    onClick={() => setForm(f => ({ ...f, avatar: avatarUrl }))}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: form.avatar === avatarUrl ? '3px solid #48bb78' : '3px solid transparent',
                      transition: 'border 0.2s',
                      backgroundColor: '#edf2f7'
                    }}
                  />
                ))}
              </div>
            </div>
            <label className="input-group">
              <span>Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                required
              />
            </label>
            <label className="input-group">
              <span>Gender</span>
              <select
                value={form.gender}
                onChange={(e) => setForm(f => ({ ...f, gender: e.target.value }))}
                required
                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e0' }}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label className="input-group">
              <span>Mobile</span>
              <input
                type="text"
                value={form.mobile}
                onChange={(e) => setForm(f => ({ ...f, mobile: e.target.value }))}
                required
              />
            </label>
            <label className="input-group">
              <span>Full Address</span>
              <textarea
                value={form.fullAddress}
                onChange={(e) => setForm(f => ({ ...f, fullAddress: e.target.value }))}
                rows="3"
                required
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e0', font: 'inherit' }}
              />
            </label>
            <div className="card-actions" style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <button type="submit" className="primary-button">Save Changes</button>
              <button type="button" className="ghost-button" onClick={handleEditToggle}>Cancel</button>
            </div>
          </form>
        )}

        {!isEditing && (
          <div className="card-actions" style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            <button type="button" className="primary-button" onClick={handleEditToggle}>
              Edit Profile
            </button>
            <button type="button" className="ghost-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>

      {user?.role !== 'admin' && (
        <div className="detail-card" style={{ marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Your Orders</h2>
          
          {(!user?.orders || user.orders.length === 0) ? (
            <p className="empty-state">You have no past orders.</p>
          ) : (
            <div className="stack" style={{ gap: '1.5rem' }}>
              {user.orders.slice().reverse().map(order => (
                <div key={order.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid #edf2f7' }}>
                    <strong>Order #{order.id.slice(-6)}</strong>
                    <span style={{ color: '#718096' }}>{new Date(order.date).toLocaleDateString()}</span>
                  </div>
                  
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem 0' }}>
                    {order.items.map(item => (
                      <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>{item.quantity}x {item.name}</span>
                        <span>{currency(item.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>Total</span>
                    <span>{currency(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
