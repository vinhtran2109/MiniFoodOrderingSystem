import React, { useState, useEffect } from 'react';
import { foodApi } from '../api';
import { useStore } from '../context/StoreContext';

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newFood, setNewFood] = useState({ name: '', price: '', category: '', image: '' });
  const { user, addToCart, showNotification } = useStore();

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await foodApi.get('/foods');
      setFoods(response.data);
    } catch (error) {
      console.error('Failed to load foods', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    try {
      await foodApi.post('/foods', newFood);
      showNotification('Food added!');
      setNewFood({ name: '', price: '', category: '', image: '' });
      fetchFoods();
    } catch (error) {
      showNotification('Failed to add food', 'error');
    }
  };

  const handleDeleteFood = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await foodApi.delete(`/foods/${id}`);
      fetchFoods();
    } catch (error) {
      showNotification('Delete failed', 'error');
    }
  };

  if (loading) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <div className="flex-between">
        <h1>Menu</h1>
      </div>

      {user?.role === 'ADMIN' && (
        <div className="card" style={{ marginTop: '20px', marginBottom: '40px' }}>
          <h3>Admin Panel: Add New Food</h3>
          <form onSubmit={handleAddFood} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '10px', marginTop: '15px' }}>
            <input placeholder="Name" value={newFood.name} onChange={e => setNewFood({ ...newFood, name: e.target.value })} required />
            <input type="number" placeholder="Price" value={newFood.price} onChange={e => setNewFood({ ...newFood, price: e.target.value })} required />
            <button type="submit" className="btn-primary">Add Food</button>
          </form>
        </div>
      )}

      <div className="food-grid">
        {foods.map(food => (
          <div key={food.id} className="card">
            <div style={{ position: 'relative' }}>
              <img
                src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'}
                alt={food.name}
                style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px', marginBottom: '12px' }}
              />
              {user?.role === 'ADMIN' && (
                <button
                  onClick={() => handleDeleteFood(food.id)}
                  style={{ position: 'absolute', top: '5px', right: '5px', background: 'red', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}
                >
                  X
                </button>
              )}
            </div>
            <h3 style={{ marginBottom: '4px' }}>{food.name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>{food.category}</p>
            <div className="flex-between">
              <span style={{ fontWeight: 'bold', fontSize: '18px' }}>${food.price}</span>
              <button
                onClick={() => addToCart(food)}
                className="btn-primary"
                style={{ padding: '6px 12px', fontSize: '14px' }}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
