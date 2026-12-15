
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserManagement from '../components/admin/UserManagement';
import AppManagement from '../components/admin/AppManagement';
import ExpertManagement from '../components/admin/ExpertManagement';
import LeadManagement from '../components/admin/LeadManagement';

type Tab = 'Users' | 'Apps' | 'Experts' | 'Leads';

const AdminDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Users');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/admin-login');
  };

  const tabs: Tab[] = ['Users', 'Apps', 'Experts', 'Leads'];

  const renderContent = () => {
    switch (activeTab) {
      case 'Users': return <UserManagement />;
      case 'Apps': return <AppManagement />;
      case 'Experts': return <ExpertManagement />;
      case 'Leads': return <LeadManagement />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gradient">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="mt-4 sm:mt-0 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>

        <div className="flex border-b border-slate-700 mb-6">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-lg font-medium transition-colors ${
                activeTab === tab 
                  ? 'border-b-2 border-cyan-400 text-cyan-400' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div>{renderContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
