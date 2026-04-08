import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userApi } from '../api';
import { useStore } from '../context/StoreContext';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '', role: 'USER' });
  const { login, showNotification } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await userApi.post('/login', {
        username: formData.username,
        password: formData.password
      });
      
      const token = resp.data.token || (typeof resp.data === 'string' ? resp.data : null);
      
      const userData = resp.data.user || {
        username: resp.data.username || formData.username,
        role: resp.data.role || formData.role, // Use role from form if backend doesn't provide it
        id: resp.data.id || '1'
      };

      if (token) {
        login(userData, token);
        showNotification(`Logged in as ${userData.role}`, 'success');
        navigate('/');
      } else {
        showNotification('Invalid credentials', 'error');
      }
    } catch (err) {
      showNotification('Login failed', 'error');
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Login</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            placeholder="Username" 
            value={formData.username} 
            onChange={e => setFormData({...formData, username: e.target.value})} 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={formData.password} 
            onChange={e => setFormData({...formData, password: e.target.value})} 
            required
          />
     

          <button type="submit" className="btn-primary">Sign In</button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          No account? <Link to="/register" style={{ color: 'var(--primary)' }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
