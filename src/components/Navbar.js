import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, BarChart3, FileText, MessageCircle, Home, GraduationCap, LogIn, Target, Building2 } from 'lucide-react';

const Navbar = ({ setIsAuthenticated }) => {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/colleges', icon: GraduationCap, label: 'Colleges' },
    { path: '/quiz', icon: Target, label: 'Quiz' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/resume', icon: FileText, label: 'Resume' },
    { path: '/chatbot', icon: MessageCircle, label: 'Chat' },
    { path: '/organization', icon: Building2, label: 'Organization' }
  ];

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      padding: '16px 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '24px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textDecoration: 'none'
        }}>
          ScholarSync
        </Link>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                color: location.pathname === path ? '#4f46e5' : '#6b7280',
                background: location.pathname === path ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                transition: 'all 0.3s ease'
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#ef4444',
              background: 'rgba(239, 68, 68, 0.1)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <LogIn size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;