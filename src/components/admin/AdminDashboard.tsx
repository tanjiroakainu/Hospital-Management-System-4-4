import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import UserManagement from './UserManagement';
import SystemStatistics from './SystemStatistics';
import SystemReports from './SystemReports';
import SystemSettings from './SystemSettings';
import ActivityLogs from './ActivityLogs';
import DepartmentManagement from './DepartmentManagement';
import EmailTemplates from './EmailTemplates';
import MaintenanceLogs from './MaintenanceLogs';
import BackupRestore from './BackupRestore';
import AuditTrail from './AuditTrail';
import BillingManagement from './BillingManagement';
import AdminCharts from './AdminCharts';
import SystemAlerts from './SystemAlerts';
import SecurityManagement from './SecurityManagement';
import ComplianceReports from './ComplianceReports';

const AdminDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'statistics' | 'reports' | 'settings' | 'logs' | 'departments' | 'templates' | 'maintenance' | 'backup' | 'audit' | 'billing' | 'alerts' | 'security' | 'compliance'>('dashboard');

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 flex-shrink-0 animate-diamond-shimmer border-2 border-red-400">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-white mb-0.5 sm:mb-1 text-xl sm:text-2xl md:text-3xl font-bold text-diamond-red truncate animate-red-glow">Admin Dashboard</h2>
            <p className="text-white text-xs sm:text-sm truncate">Welcome back, <span className="font-semibold text-white">{currentUser?.name}</span></p>
          </div>
        </div>
      </div>

      <div className="flex gap-1 sm:gap-2 border-b-2 border-red-500/30 mb-4 sm:mb-6 md:mb-8 overflow-x-auto scrollbar-hide pb-1 -mx-3 sm:-mx-4 md:-mx-6 lg:-mx-8 px-3 sm:px-4 md:px-6 lg:px-8">
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'dashboard' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('dashboard')}
        >
          Overview
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'users' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('users')}
        >
          <span className="hidden sm:inline">User Management</span>
          <span className="sm:hidden">Users</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'statistics' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('statistics')}
        >
          Statistics
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'reports' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'settings' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'logs' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('logs')}
        >
          <span className="hidden sm:inline">Activity Logs</span>
          <span className="sm:hidden">Logs</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'departments' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('departments')}
        >
          Departments
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'templates' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('templates')}
        >
          <span className="hidden md:inline">Email Templates</span>
          <span className="md:hidden">Templates</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'maintenance' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('maintenance')}
        >
          Maintenance
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'backup' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('backup')}
        >
          Backup
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'audit' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('audit')}
        >
          Audit Trail
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'billing' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('billing')}
        >
          Billing
        </button>
      </div>

      <div className="min-h-[300px] sm:min-h-[400px]">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1 animate-neon-pulse">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center flex-shrink-0 border border-red-400/50 shadow-lg shadow-red-500/30">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-400 text-lg sm:text-xl font-bold animate-red-glow">Purpose</h3>
              </div>
              <p className="text-white text-sm sm:text-base leading-relaxed">Manage system users, oversee operations, and maintain healthcare records with comprehensive administrative controls.</p>
            </div>
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1 animate-neon-pulse">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center flex-shrink-0 border border-red-400/50 shadow-lg shadow-red-500/30">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-red-400 text-lg sm:text-xl font-bold animate-red-glow">Features</h3>
              </div>
              <ul className="space-y-2 sm:space-y-3 text-white text-sm sm:text-base">
                <li className="flex items-start">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  User management (add/edit/delete users)
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Role assignment (doctor, nurse, patient)
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  System statistics and analytics
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Reports and system oversight
                </li>
              </ul>
            </div>
          </div>
        )}
        {activeTab === 'dashboard' && <AdminCharts />}
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'statistics' && <SystemStatistics />}
        {activeTab === 'reports' && <SystemReports />}
        {activeTab === 'settings' && <SystemSettings />}
        {activeTab === 'logs' && <ActivityLogs />}
        {activeTab === 'departments' && <DepartmentManagement />}
        {activeTab === 'templates' && <EmailTemplates />}
        {activeTab === 'maintenance' && <MaintenanceLogs />}
        {activeTab === 'backup' && <BackupRestore />}
        {activeTab === 'audit' && <AuditTrail />}
        {activeTab === 'billing' && <BillingManagement />}
        {activeTab === 'alerts' && <SystemAlerts />}
        {activeTab === 'security' && <SecurityManagement />}
        {activeTab === 'compliance' && <ComplianceReports />}
      </div>
    </div>
  );
};

export default AdminDashboard;
