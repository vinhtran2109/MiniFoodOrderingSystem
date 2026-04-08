import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { user, logout, cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container flex-between">
        <Link to="/" style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--primary)' }}>
          FoodOrdering
        </Link>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: '500' }}>Menu</Link>
          <Link to="/cart" style={{ fontWeight: '500' }}>Cart ({cartCount})</Link>
          {user ? (
            <>
              <Link to="/orders" style={{ fontWeight: '500' }}>Orders</Link>
              <span style={{ color: 'var(--text-muted)' }}>|</span>
              <span style={{ fontWeight: '600' }}>{user.username}</span>
              <button onClick={logout} className="btn-outline" style={{ padding: '6px 12px' }}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
