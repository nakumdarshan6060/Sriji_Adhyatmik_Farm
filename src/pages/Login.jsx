import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isStrongPassword = (value) => /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(value.trim());

function validateLoginForm(form) {
  const errors = {};

  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (form.password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters with letters and numbers.';
  }

  if (form.password.trim().length >= 6 && !isStrongPassword(form.password)) {
    errors.password = 'Password must include at least one letter and one number.';
  }

  return errors;
}

export function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  if (user) {
    return <Navigate to={location.state?.from || '/'} replace />;
  }

  const submitForm = (event) => {
    event.preventDefault();
    const validationErrors = validateLoginForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMessage('Please fix the highlighted fields.');
      return;
    }

    setErrors({});
    setMessage('');
    const result = login(form);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    navigate(location.state?.from || '/');
  };

  return (
    <div className="auth-card">
      <div className="section-heading">
        <h1>Login</h1>
        <p>Use demo user credentials or the predefined admin account.</p>
      </div>

      <form className="auth-form" onSubmit={submitForm}>
        <label className="input-group">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, email: value }));
              setErrors((current) => ({ ...current, email: '' }));
            }}
            aria-invalid={Boolean(errors.email)}
            className={errors.email ? 'input-invalid' : ''}
            required
          />
          {errors.email && <small className="field-error">{errors.email}</small>}
        </label>
        <label className="input-group">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, password: value }));
              setErrors((current) => ({ ...current, password: '' }));
            }}
            aria-invalid={Boolean(errors.password)}
            className={errors.password ? 'input-invalid' : ''}
            required
          />
          {form.password && (
            <small className={`password-status ${isStrongPassword(form.password) ? 'valid' : 'invalid'}`}>
              {isStrongPassword(form.password) ? 'Password is valid.' : 'Password is not valid.'}
            </small>
          )}
          {errors.password && <small className="field-error">{errors.password}</small>}
        </label>
        {message && <p className="form-message">{message}</p>}
        <button type="submit" className="primary-button">
          Login
        </button>
        <p className="form-note">
          New users should <Link to="/register">register here</Link> with name, gender, mobile
          number, email, and full address.
        </p>
      </form>
    </div>
  );
}
