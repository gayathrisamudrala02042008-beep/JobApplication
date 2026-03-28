import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ADMIN_PASSWORD = 'admin123';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'User',
    adminSecret: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password) {
      setError('Please fill all required fields');
      return;
    }

    if (form.role === 'Admin' && form.adminSecret !== ADMIN_PASSWORD) {
      setError('Invalid admin password');
      return;
    }

    try {
      signup({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role
      });
      alert('Signup successful. Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (        
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create your account</h2>
        <p className="auth-subtitle">Sign up as User or Admin</p>
        
        {error && <div className="alert-error">{error}</div>}  

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Choose a strong password"
            />
          </div>

          <div className="form-inline">
            <div className="form-group">
              <label>Role</label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            {form.role === 'Admin' && (
              <div className="form-group">
                <label>Admin Password</label>
                <input
                  type="password"
                  name="adminSecret"
                  value={form.adminSecret}
                  onChange={handleChange}
                  placeholder="Enter correct admin password"
                />
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary full-width">
            Signup
          </button>
        </form>
      </div>
    </div>
  );
}
