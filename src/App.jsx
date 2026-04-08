import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const NotificationToast = () => {
  const { notification } = useStore();
  
  if (!notification) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[200] animate-fade-in" style={{ position: 'fixed', bottom: '32px', right: '32px', zIndex: '200' }}>
      <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl glass shadow-2xl ${notification.type === 'error' ? 'border-red-500/50' : 'border-primary/50'}`} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 24px', borderRadius: '16px', border: '1px solid', borderColor: notification.type === 'error' ? 'rgba(239,68,68,0.5)' : 'rgba(249,115,22,0.5)' }}>
        {notification.type === 'error' ? (
          <AlertCircle className="text-red-500" />
        ) : (
          <CheckCircle className="text-primary" />
        )}
        <span className="font-semibold">{notification.msg}</span>
      </div>
    </div>
  );
};

const AppContent = () => {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
      <footer className="py-12 border-t border-white/5 mt-auto" style={{ padding: '48px 0', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 'auto' }}>
        <div className="container text-center text-text-muted text-sm">
          <p>&copy; 2024 MiniFood Ordering System. All rights reserved.</p>
        </div>
      </footer>
      <NotificationToast />
    </>
  );
};

function App() {
  return (
    <StoreProvider>
      <Router>
        <AppContent />
      </Router>
    </StoreProvider>
  );
}

export default App;