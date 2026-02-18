import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import BookAppointment from './BookAppointment';
import PatientAppointments from './PatientAppointments';
import PatientProfile from './PatientProfile';
import MedicalRecords from './MedicalRecords';
import PrescriptionHistory from './PrescriptionHistory';
import TestResults from './TestResults';
import Notifications from './Notifications';
import HealthTips from './HealthTips';
import AppointmentReminders from './AppointmentReminders';
import PaymentHistory from './PaymentHistory';
import EmergencyContacts from './EmergencyContacts';
import AppointmentReviews from './AppointmentReviews';
import InsuranceInfo from './InsuranceInfo';
import HealthGoals from './HealthGoals';
import PatientCharts from './PatientCharts';
import SymptomChecker from './SymptomChecker';
import WellnessTracking from './WellnessTracking';

const PatientDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'book' | 'appointments' | 'records' | 'prescriptions' | 'testresults' | 'notifications' | 'healthtips' | 'reminders' | 'payments' | 'contacts' | 'profile' | 'reviews' | 'insurance' | 'goals' | 'symptoms' | 'wellness'>('dashboard');

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="mb-4 sm:mb-6 md:mb-8">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 flex-shrink-0 animate-diamond-shimmer border-2 border-red-400">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-white mb-0.5 sm:mb-1 text-xl sm:text-2xl md:text-3xl font-bold text-diamond-red truncate animate-red-glow">Patient Dashboard</h2>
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
            activeTab === 'book' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('book')}
        >
          <span className="hidden sm:inline">Book Appointment</span>
          <span className="sm:hidden">Book</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'appointments' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('appointments')}
        >
          <span className="hidden sm:inline">My Appointments</span>
          <span className="sm:hidden">Appointments</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'records' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('records')}
        >
          <span className="hidden sm:inline">Medical Records</span>
          <span className="sm:hidden">Records</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'prescriptions' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('prescriptions')}
        >
          Prescriptions
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'testresults' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('testresults')}
        >
          <span className="hidden sm:inline">Test Results</span>
          <span className="sm:hidden">Tests</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'notifications' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'healthtips' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('healthtips')}
        >
          <span className="hidden sm:inline">Health Tips</span>
          <span className="sm:hidden">Tips</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'reminders' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('reminders')}
        >
          Reminders
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'payments' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('payments')}
        >
          Payments
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'contacts' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('contacts')}
        >
          <span className="hidden md:inline">Emergency Contacts</span>
          <span className="md:hidden">Contacts</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'profile' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('profile')}
        >
          <span className="hidden sm:inline">My Profile</span>
          <span className="sm:hidden">Profile</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'reviews' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'insurance' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('insurance')}
        >
          Insurance
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'goals' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('goals')}
        >
          <span className="hidden sm:inline">Health Goals</span>
          <span className="sm:hidden">Goals</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'symptoms' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('symptoms')}
        >
          <span className="hidden sm:inline">Symptom Checker</span>
          <span className="sm:hidden">Symptoms</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'wellness' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('wellness')}
        >
          <span className="hidden sm:inline">Wellness Tracking</span>
          <span className="sm:hidden">Wellness</span>
        </button>
      </div>

      <div className="min-h-[300px] sm:min-h-[400px]">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Purpose</h3>
              </div>
              <p className="text-white text-sm sm:text-base leading-relaxed">Book appointments, view your medical records, prescriptions, test results, and manage your healthcare needs all in one place.</p>
            </div>
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Quick Actions</h3>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:gap-3">
                <button onClick={() => setActiveTab('book')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Book New Appointment
                </button>
                <button onClick={() => setActiveTab('appointments')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  View My Appointments
                </button>
                <button onClick={() => setActiveTab('records')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Medical Records
                </button>
                <button onClick={() => setActiveTab('prescriptions')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-indigo-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Prescription History
                </button>
                <button onClick={() => setActiveTab('testresults')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Test Results
                </button>
                <button onClick={() => setActiveTab('profile')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-gray-600 hover:to-gray-700 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'dashboard' && <PatientCharts />}
        {activeTab === 'book' && <BookAppointment />}
        {activeTab === 'appointments' && <PatientAppointments />}
        {activeTab === 'records' && <MedicalRecords />}
        {activeTab === 'prescriptions' && <PrescriptionHistory />}
        {activeTab === 'testresults' && <TestResults />}
        {activeTab === 'notifications' && <Notifications />}
        {activeTab === 'healthtips' && <HealthTips />}
        {activeTab === 'reminders' && <AppointmentReminders />}
        {activeTab === 'payments' && <PaymentHistory />}
        {activeTab === 'contacts' && <EmergencyContacts />}
        {activeTab === 'profile' && <PatientProfile />}
        {activeTab === 'reviews' && <AppointmentReviews />}
        {activeTab === 'insurance' && <InsuranceInfo />}
        {activeTab === 'goals' && <HealthGoals />}
        {activeTab === 'symptoms' && <SymptomChecker />}
        {activeTab === 'wellness' && <WellnessTracking />}
      </div>
    </div>
  );
};

export default PatientDashboard;
