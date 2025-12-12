import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Trade from './pages/Trade';
import History from './pages/History';
import Profile from './pages/Profile';
import BottomNav from './components/layout/BottomNav';
import { NavItemType } from './types';

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState<NavItemType>('Home');

  // Update active nav based on URL
  useEffect(() => {
    const path = location.pathname.substring(1); // remove leading '/'
    if (path === '') {
      setActiveNav('Home');
    } else if (['trade', 'history', 'profile'].includes(path)) {
      setActiveNav(path.charAt(0).toUpperCase() + path.slice(1) as NavItemType);
    }
  }, [location]);

  const handleNavChange = (item: NavItemType) => {
    setActiveNav(item);
    // Navigate to the corresponding route
    if (item === 'Home') {
      navigate('/');
    } else {
      navigate(`/${item.toLowerCase()}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trade" element={<Trade />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <BottomNav activeItem={activeNav} onItemClick={handleNavChange} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
