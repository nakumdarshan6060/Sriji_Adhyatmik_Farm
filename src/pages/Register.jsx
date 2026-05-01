import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isValidMobile = (value) => /^\d{10}$/.test(value.trim());
const isStrongPassword = (value) => /^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(value.trim());

function validateRegisterForm(form) {
  const errors = {};

  if (form.name.trim().length < 3) {
    errors.name = 'Full name must be at least 3 characters.';
  }

  if (!form.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!isValidMobile(form.mobile)) {
    errors.mobile = 'Mobile number must be exactly 10 digits.';
  }

  if (!isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (form.fullAddress.trim().length < 10) {
    errors.fullAddress = 'Full address must be at least 10 characters.';
  }

  if (form.password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters with letters and numbers.';
  }

  if (form.password.trim().length >= 6 && !isStrongPassword(form.password)) {
    errors.password = 'Password must include at least one letter and one number.';
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please re-enter your password.';
  }

  if (form.confirmPassword && form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function RegisterPage() {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    gender: '',
    mobile: '',
    email: '',
    fullAddress: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  if (user) {
    return <Navigate to="/" replace />;
  }

  const submitForm = (event) => {
    event.preventDefault();
    const validationErrors = validateRegisterForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMessage('Please fix the highlighted fields.');
      return;
    }

    setErrors({});
    setMessage('');
    const { confirmPassword, ...registerData } = form;
    const result = register(registerData);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    navigate('/');
  };

  return (
    <div className="auth-card">
      <div className="section-heading">
        <h1>Register</h1>
        <p>Create a local user account stored in the browser.</p>
      </div>

      <form className="auth-form" onSubmit={submitForm}>
        <label className="input-group">
          <span>Full name</span>
          <input
            type="text"
            value={form.name}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, name: value }));
              setErrors((current) => ({ ...current, name: '' }));
            }}
            aria-invalid={Boolean(errors.name)}
            className={errors.name ? 'input-invalid' : ''}
            required
          />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className="input-group">
          <span>Gender</span>
          <select
            value={form.gender}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, gender: value }));
              setErrors((current) => ({ ...current, gender: '' }));
            }}
            aria-invalid={Boolean(errors.gender)}
            className={errors.gender ? 'input-invalid' : ''}
            required
          >
            <option value="" disabled>
              Select gender
            </option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
          {errors.gender && <small className="field-error">{errors.gender}</small>}
        </label>
        <label className="input-group">
          <span>Mobile number</span>
          <input
            type="tel"
            inputMode="tel"
            value={form.mobile}
            onChange={(event) => {
              const value = event.target.value.replace(/\D/g, '').slice(0, 10);
              setForm((current) => ({ ...current, mobile: value }));
              setErrors((current) => ({ ...current, mobile: '' }));
            }}
            placeholder="e.g. 9876543210"
            aria-invalid={Boolean(errors.mobile)}
            className={errors.mobile ? 'input-invalid' : ''}
            required
          />
          {errors.mobile && <small className="field-error">{errors.mobile}</small>}
        </label>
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
          <span>Full address</span>
          <textarea
            rows="4"
            value={form.fullAddress}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, fullAddress: value }));
              setErrors((current) => ({ ...current, fullAddress: '' }));
            }}
            placeholder="House / street / city / state / postal code"
            aria-invalid={Boolean(errors.fullAddress)}
            className={errors.fullAddress ? 'input-invalid' : ''}
            required
          />
          {errors.fullAddress && <small className="field-error">{errors.fullAddress}</small>}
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
        <label className="input-group">
          <span>Confirm password</span>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(event) => {
              const value = event.target.value;
              setForm((current) => ({ ...current, confirmPassword: value }));
              setErrors((current) => ({ ...current, confirmPassword: '' }));
            }}
            aria-invalid={Boolean(errors.confirmPassword)}
            className={errors.confirmPassword ? 'input-invalid' : ''}
            required
          />
          {form.confirmPassword && (
            <small
              className={`password-status ${
                form.confirmPassword === form.password ? 'valid' : 'invalid'
              }`}
            >
              {form.confirmPassword === form.password
                ? 'Passwords match.'
                : 'Passwords do not match.'}
            </small>
          )}
          {errors.confirmPassword && <small className="field-error">{errors.confirmPassword}</small>}
        </label>
        {message && <p className="form-message">{message}</p>}
        <button type="submit" className="primary-button">
          Create Account
        </button>
       </form>
    </div>
  );
}
