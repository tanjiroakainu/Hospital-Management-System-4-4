import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import NurseAppointments from './NurseAppointments';
import PatientCheckIn from './PatientCheckIn';
import CareNotes from './CareNotes';
import MedicationTracking from './MedicationTracking';
import ShiftManagement from './ShiftManagement';
import PatientMonitoring from './PatientMonitoring';
import InventoryManagement from './InventoryManagement';
import PatientDischarge from './PatientDischarge';
import BedManagement from './BedManagement';
import CarePlans from './CarePlans';
import NurseCharts from './NurseCharts';
import MedicationAdminRecords from './MedicationAdminRecords';
import QualityAssurance from './QualityAssurance';

const NurseDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'checkin' | 'notes' | 'medications' | 'shifts' | 'monitoring' | 'inventory' | 'discharge' | 'beds' | 'careplans' | 'adminrecords' | 'quality'>('dashboard');

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="mb-4 sm:mb-6 md:mb-8">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 flex-shrink-0 animate-diamond-shimmer border-2 border-red-400">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-white mb-0.5 sm:mb-1 text-xl sm:text-2xl md:text-3xl font-bold text-diamond-red truncate animate-red-glow">Nurse Dashboard</h2>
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
            activeTab === 'appointments' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('appointments')}
        >
          <span className="hidden sm:inline">All Appointments</span>
          <span className="sm:hidden">Appointments</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'checkin' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('checkin')}
        >
          <span className="hidden sm:inline">Patient Check-In</span>
          <span className="sm:hidden">Check-In</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'notes' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('notes')}
        >
          Care Notes
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'medications' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('medications')}
        >
          Medications
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'shifts' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('shifts')}
        >
          <span className="hidden sm:inline">My Shifts</span>
          <span className="sm:hidden">Shifts</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'monitoring' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('monitoring')}
        >
          Monitoring
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'inventory' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('inventory')}
        >
          Inventory
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'discharge' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('discharge')}
        >
          <span className="hidden sm:inline">Discharge</span>
          <span className="sm:hidden">Discharge</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'beds' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('beds')}
        >
          Beds
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'careplans' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('careplans')}
        >
          <span className="hidden sm:inline">Care Plans</span>
          <span className="sm:hidden">Plans</span>
        </button>
      </div>

      <div className="min-h-[300px] sm:min-h-[400px]">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Purpose</h3>
              </div>
              <p className="text-white text-sm sm:text-base leading-relaxed">Assist with patient care, manage check-ins, record vital signs, and maintain comprehensive care notes for optimal patient support.</p>
            </div>
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Quick Actions</h3>
              </div>
              <div className="flex flex-col gap-2 sm:gap-3">
                <button onClick={() => setActiveTab('appointments')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  View All Appointments
                </button>
                <button onClick={() => setActiveTab('checkin')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Patient Check-In
                </button>
                <button onClick={() => setActiveTab('notes')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Care Notes
                </button>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'dashboard' && <NurseCharts />}
        {activeTab === 'appointments' && <NurseAppointments />}
        {activeTab === 'checkin' && <PatientCheckIn />}
        {activeTab === 'notes' && <CareNotes />}
        {activeTab === 'medications' && <MedicationTracking />}
        {activeTab === 'shifts' && <ShiftManagement />}
        {activeTab === 'monitoring' && <PatientMonitoring />}
        {activeTab === 'inventory' && <InventoryManagement />}
        {activeTab === 'discharge' && <PatientDischarge />}
        {activeTab === 'beds' && <BedManagement />}
        {activeTab === 'careplans' && <CarePlans />}
        {activeTab === 'adminrecords' && <MedicationAdminRecords />}
        {activeTab === 'quality' && <QualityAssurance />}
      </div>
    </div>
  );
};

export default NurseDashboard;
