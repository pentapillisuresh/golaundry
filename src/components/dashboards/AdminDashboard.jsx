import { useState } from 'react';
import Layout from '../Layout';
import DashboardOverview from '../admin/DashboardOverview';
import FactoryStoreManagement from '../admin/FactoryStoreManagement';
import SettingsModule from '../admin/SettingsModule';
import ReportsModule from '../admin/ReportsModule';
import AccountsBilling from '../admin/AccountsBilling';
import UserManagement from '../admin/UserManagement';

function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'factory-store', label: 'Factory & Stores', icon: 'Building2' },
    { id: 'users', label: 'User Management', icon: 'Users' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'reports', label: 'Reports', icon: 'FileText' },
    { id: 'accounts', label: 'Accounts & Billing', icon: 'DollarSign' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'factory-store':
        return <FactoryStoreManagement />;
      case 'users':
        return <UserManagement />;
      case 'settings':
        return <SettingsModule />;
      case 'reports':
        return <ReportsModule />;
      case 'accounts':
        return <AccountsBilling />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <Layout
      user={user}
      onLogout={onLogout}
      menuItems={menuItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
}

export default AdminDashboard;
