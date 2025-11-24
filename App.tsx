import React, { useState } from 'react';
import { Dashboard } from './screens/Dashboard';
import LoginScreen from './screens/LoginScreen';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return isLoggedIn ? <Dashboard onLogout={handleLogout} /> : <LoginScreen onLoginSuccess={handleLoginSuccess} />;
};

export default App;