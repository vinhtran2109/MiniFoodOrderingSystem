import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userApi } from '../api';
import { useStore } from '../context/StoreContext';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '', role: '' });
  const { showNotification } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userApi.post('/register', formData);
      showNotification('Success! Please login.');
      navigate('/login');
    } catch (err) {
      showNotification('Register failed', 'error');
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Register</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            placeholder="Username" 
            value={formData.username} 
            onChange={e => setFormData({...formData, username: e.target.value})} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={formData.password} 
            onChange={e => setFormData({...formData, password: e.target.value})} 
          />
           <input 
            type="password" 
            placeholder="Confirm Password" 
            value={formData.confirmPassword} 
            onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })} 
          />
       
          <button type="submit" className="btn-primary">Create Account</button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          Have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
