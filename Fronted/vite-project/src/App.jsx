import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Desboard.jsx';
import Home from './pages/Home.jsx';
import CollectorDashboard from './pages/CollectorDashboard.jsx';
 
import './App.css';

const TOKEN_KEY = 'smart_waste_token';
const USER_KEY = 'smart_waste_user';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user data and check token on initial load
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);
    
    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (e) {
        // Clear storage if data is corrupted
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
      }
    }
  }, []); // Run only on mount

  // Handler for successful login or registration
  const handleAuthSuccess = (token, userData) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setUser(userData);
    if (userData.role === 'Collector') {
      navigate('/collector-dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  // Handler for logout
  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    navigate('/login');
  };
  
  // Custom Protected Route component
  const ProtectedRoute = ({ element }) => {
    // If user is null, redirect to login
    return user ? element : <Login onAuthSuccess={handleAuthSuccess} />;
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-content-light dark:text-content-dark antialiased font-display">
      <Routes>
        {/* Public Routes - Pass the success handler */}
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={<Login onAuthSuccess={handleAuthSuccess} />}
        />
        <Route
          path="/register"
          element={<Register onAuthSuccess={handleAuthSuccess} />}
        />
       
        
        {/* Protected Route - Pass the user object and logout handler */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute element={<Dashboard user={user} onLogout={handleLogout} />} />}
        />
        <Route
          path="/collector-dashboard"
          element={<ProtectedRoute element={<CollectorDashboard user={user} onLogout={handleLogout} />} />}
        />
        
        {/* Default redirect to Home or Dashboard */}
        <Route
          path="*"
          element={user ? <ProtectedRoute element={<Dashboard user={user} onLogout={handleLogout} />} /> : <Home />}
        />
      </Routes>
    </div>
  );
}

export default App;