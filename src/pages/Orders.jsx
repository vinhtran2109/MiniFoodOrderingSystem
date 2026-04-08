import React, { useState, useEffect } from 'react';
import { orderApi } from '../api';
import { useStore } from '../context/StoreContext';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useStore();

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const resp = await orderApi.get('/orders', { params: { userId: user.id } });
      setOrders(resp.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="container">Please login.</div>;
  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1>Order History</h1>
      <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {orders.map(order => (
          <div key={order.id} className="card flex-between">
            <div>
              <h3 style={{ fontSize: '16px' }}>Order #{order.id}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Total: ${order.totalPrice}</p>
            </div>
            <span className={`badge ${order.status === 'PENDING' ? 'status-pending' : 'status-paid'}`}>
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
