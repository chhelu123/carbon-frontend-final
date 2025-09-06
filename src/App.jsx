import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import DeveloperDashboard from './pages/DeveloperDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import CreateProject from './pages/CreateProject';
import Marketplace from './pages/Marketplace';
import SellCredits from './pages/SellCredits';
import Analytics from './pages/Analytics';

function Navbar({ user, logout }) {
  const location = useLocation();
  
  const getNavItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { path: '/', label: 'Dashboard', active: location.pathname === '/' },
          { path: '/marketplace', label: 'Marketplace', active: location.pathname === '/marketplace' }
        ];
      case 'developer':
        return [
          { path: '/', label: 'Dashboard', active: location.pathname === '/' || location.pathname === '/dashboard' },
          { path: '/create-project', label: 'New Project', active: location.pathname === '/create-project' },
          { path: '/analytics', label: 'Analytics', active: location.pathname === '/analytics' }
        ];
      case 'buyer':
        return [
          { path: '/', label: 'Dashboard', active: location.pathname === '/' },
          { path: '/marketplace', label: 'Marketplace', active: location.pathname === '/marketplace' }
        ];
      default:
        return [];
    }
  };

  const getRoleColor = () => {
    switch (user.role) {
      case 'admin': return '#dc2626';
      case 'developer': return '#059669';
      case 'buyer': return '#d97706';
      default: return '#6b7280';
    }
  };

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid #e5e7eb',
      padding: '0 24px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '64px'
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}>
          <h1 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#0f172a',
            margin: '0',
            letterSpacing: '-0.025em'
          }}>Blue Carbon MRV</h1>
          
          {/* Navigation Links */}
          <div style={{
            display: 'flex',
            gap: '8px'
          }}>
            {getNavItems().map((item) => (
              <a
                key={item.path}
                href={item.path}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  textDecoration: 'none',
                  color: item.active ? getRoleColor() : '#64748b',
                  background: item.active ? `${getRoleColor()}15` : 'transparent',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!item.active) {
                    e.target.style.background = '#f8fafc';
                    e.target.style.color = '#374151';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!item.active) {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#64748b';
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        
        {/* User Info */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '8px 16px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              background: getRoleColor(),
              borderRadius: '50%'
            }}></div>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              textTransform: 'capitalize'
            }}>
              {user.role}
            </span>
            <span style={{
              fontSize: '14px',
              color: '#64748b'
            }}>
              {user.name}
            </span>
          </div>
          
          <button
            onClick={logout}
            style={{
              background: '#ef4444',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#dc2626';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#ef4444';
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

function AppContent({ user, setUser }) {
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Navbar user={user} logout={logout} />
      
      <Routes>
        {user.role === 'admin' && (
          <>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
        {user.role === 'developer' && (
          <>
            <Route path="/" element={<DeveloperDashboard />} />
            <Route path="/dashboard" element={<DeveloperDashboard />} />
            <Route path="/create-project" element={<CreateProject />} />
            <Route path="/sell-credits" element={<SellCredits />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
        {user.role === 'buyer' && (
          <>
            <Route path="/" element={<BuyerDashboard />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    const parsedUser = savedUser ? JSON.parse(savedUser) : null;
    console.log('App loading, user from localStorage:', parsedUser);
    return parsedUser;
  });

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <AppContent user={user} setUser={setUser} />
    </Router>
  );
}

export default App;