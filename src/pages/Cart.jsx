import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { orderApi, paymentApi } from '../api';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, user, showNotification } = useStore();
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!user) return navigate('/login');
    try {
      const orderResp = await orderApi.post('/orders', {
        userId: String(user.id),
        items: cart.map(i => ({ foodId: String(i.id), quantity: Number(i.quantity) })),
        // totalPrice: total,
      });
      await paymentApi.post('/payments', {
        orderId: Number(orderResp.data.id),
        userId: Number(user.id),
        amount: total,
        paymentMethod: 'CASH',
      });
      showNotification('Success!');
      clearCart();
      navigate('/orders');
    } catch (err) {
      const message = err?.response?.data?.message || err?.response?.data?.error || 'Order failed';
      showNotification(message, 'error');
    }
  };

  if (cart.length === 0) return <div className="container" style={{ padding: '40px' }}>Cart is empty. <Link to="/">Browse Menu</Link></div>;

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1>Your Cart</h1>
      <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {cart.map(item => (
          <div key={item.id} className="card flex-between">
            <div>
              <h3 style={{ fontSize: '16px' }}>{item.name}</h3>
              <p style={{ color: 'var(--text-muted)' }}>${item.price} x {item.quantity}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <button className="btn-outline" onClick={() => updateQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button className="btn-outline" onClick={() => updateQuantity(item.id, 1)}>+</button>
              <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', marginLeft: '10px' }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="card" style={{ marginTop: '24px', textAlign: 'right' }}>
        <h2 style={{ marginBottom: '15px' }}>Total: ${total.toFixed(2)}</h2>
        <button onClick={handleCheckout} className="btn-primary" style={{ padding: '12px 24px' }}>Place Order</button>
      </div>
    </div>
  );
};

export default Cart;
