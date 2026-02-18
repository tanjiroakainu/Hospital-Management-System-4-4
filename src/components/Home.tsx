import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-futuristic-red diamond-pattern relative overflow-hidden">
      {/* Animated background elements (raining blood is in Layout for entire system) */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animate-red-glow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-800 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-blob animation-delay-2000 animate-red-glow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000 animate-red-glow"></div>
        {/* Diamond shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-red-600 opacity-10 rotate-45 animate-diamond-rotate"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-red-500 opacity-10 rotate-45 animate-diamond-rotate animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 mb-6 animate-diamond-shimmer border-2 border-red-400">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-diamond-red mb-4 sm:mb-6 animate-red-glow">
            AzureVault
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-white mb-2 sm:mb-4">
            Healthcare Management System
          </p>
          <p className="text-base sm:text-lg text-white max-w-2xl mx-auto">
            Advanced healthcare management platform with role-based access control, appointment scheduling, and comprehensive patient care management.
          </p>
        </div>

        {/* System Flow Section */}
        <div className="glass-diamond rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 mb-12 sm:mb-16 animate-fadeIn">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-diamond-red mb-6 sm:mb-8 text-center animate-red-glow">
            System Flow
          </h2>
          
          <div className="space-y-8 sm:space-y-10">
            {/* Step 1 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">1</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Patient Registration</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  Patients can register themselves through the registration page. They provide personal information, medical history, and create their account credentials. Upon successful registration, patients are automatically logged in and redirected to their dashboard.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">2</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">User Authentication</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  All users (Patients, Doctors, Nurses, and Administrators) authenticate through the login page using their email and password. The system validates credentials and redirects users to their role-specific dashboard based on their assigned role.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">3</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Role-Based Dashboards</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  After authentication, users access their personalized dashboard:
                  <ul className="list-disc list-inside mt-2 sm:mt-3 space-y-2 text-white text-sm sm:text-base ml-4">
                    <li><strong className="text-white">Patients:</strong> Book appointments, view medical records, manage prescriptions, track health goals</li>
                    <li><strong className="text-white">Doctors:</strong> Manage appointments, view patient records, create prescriptions, schedule follow-ups</li>
                    <li><strong className="text-white">Nurses:</strong> Patient check-ins, vital signs recording, care notes, medication tracking</li>
                    <li><strong className="text-white">Administrators:</strong> User management, system statistics, reports, settings, audit trails</li>
                  </ul>
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">4</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Appointment Management</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  Patients book appointments by selecting a doctor, date, time, and providing a reason. The system checks for conflicts and availability. Doctors can view, manage, and update appointment statuses. Nurses assist with patient check-ins and record vital signs during appointments.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">5</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Healthcare Records Management</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  Doctors create and manage medical records, prescriptions, lab results, and treatment plans. Nurses record vital signs, care notes, and medication administration. Patients can view their complete medical history, prescriptions, test results, and track their health goals.
                </p>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center border-2 border-red-400 shadow-lg shadow-red-500/50">
                <span className="text-white font-bold text-lg sm:text-xl rotate-[-45deg]">6</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">System Administration</h3>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  Administrators manage the entire system: add/edit users, assign roles, view system statistics and analytics, generate reports, configure system settings, maintain audit trails, manage departments, handle billing, and ensure system security through comprehensive oversight.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center mb-4 border border-red-400/50 shadow-lg shadow-red-500/30">
              <svg className="w-6 h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Role-Based Access</h3>
            <p className="text-white text-sm sm:text-base">Secure role-based access control for patients, doctors, nurses, and administrators</p>
          </div>

          <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center mb-4 border border-red-400/50 shadow-lg shadow-red-500/30">
              <svg className="w-6 h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Appointment Scheduling</h3>
            <p className="text-white text-sm sm:text-base">Easy appointment booking with conflict detection and availability management</p>
          </div>

          <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center mb-4 border border-red-400/50 shadow-lg shadow-red-500/30">
              <svg className="w-6 h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Medical Records</h3>
            <p className="text-white text-sm sm:text-base">Comprehensive medical records management with prescriptions and lab results</p>
          </div>

          <div className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-diamond-red rounded-lg rotate-45 flex items-center justify-center mb-4 border border-red-400/50 shadow-lg shadow-red-500/30">
              <svg className="w-6 h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Analytics & Reports</h3>
            <p className="text-white text-sm sm:text-base">Real-time analytics, charts, and comprehensive reporting system</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-diamond-red text-white rounded-lg text-base sm:text-lg font-semibold cursor-pointer hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg shadow-red-500/50 hover:shadow-xl hover:shadow-red-600/60 animate-neon-pulse border border-red-400/50 text-center"
          >
            Register as Patient
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-black/30 backdrop-blur-sm text-white border-2 border-red-500/30 rounded-lg text-base sm:text-lg font-semibold cursor-pointer hover:bg-black/40 hover:border-red-500/50 transform hover:scale-105 transition-all duration-200 text-center"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
