import { useState } from 'react';
import LoginPage from './components/LoginPage';
import AdminDashboard from './components/dashboards/AdminDashboard';
import StoreManagerDashboard from './components/dashboards/StoreManagerDashboard';
import FactoryDashboard from './components/dashboards/FactoryDashboard';
import AccountsDashboard from './components/dashboards/AccountsDashboard';
import CommercialDashboard from './components/dashboards/CommercialDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (role) => {
    setCurrentUser({ role, name: getRoleName(role) });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const getRoleName = (role) => {
    const roleNames = {
      admin: 'Administrator',
      store_manager: 'Store Manager',
      factory: 'Factory Manager',
      accounts: 'Accounts Manager',
      commercial: 'Commercial Manager'
    };
    return roleNames[role] || role;
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentUser.role === 'admin' && <AdminDashboard user={currentUser} onLogout={handleLogout} />}
      {currentUser.role === 'store_manager' && <StoreManagerDashboard user={currentUser} onLogout={handleLogout} />}
      {currentUser.role === 'factory' && <FactoryDashboard user={currentUser} onLogout={handleLogout} />}
      {currentUser.role === 'accounts' && <AccountsDashboard user={currentUser} onLogout={handleLogout} />}
      {currentUser.role === 'commercial' && <CommercialDashboard user={currentUser} onLogout={handleLogout} />}
    </div>
  );
}

export default App;
