import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import DoctorAppointments from './DoctorAppointments';
import PatientRecords from './PatientRecords';
import Prescriptions from './Prescriptions';
import DoctorSchedule from './DoctorSchedule';
import LabResults from './LabResults';
import ConsultationNotes from './ConsultationNotes';
import Referrals from './Referrals';
import PatientHistoryTimeline from './PatientHistoryTimeline';
import TreatmentPlans from './TreatmentPlans';
import FollowUpScheduling from './FollowUpScheduling';
import DoctorCharts from './DoctorCharts';
import TelemedicineSessions from './TelemedicineSessions';
import MedicalImaging from './MedicalImaging';
import ClinicalDecisionSupport from './ClinicalDecisionSupport';

const DoctorDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'records' | 'prescriptions' | 'schedule' | 'labresults' | 'consultations' | 'referrals' | 'timeline' | 'treatment' | 'followup' | 'telemedicine' | 'imaging' | 'decisions'>('dashboard');

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="mb-4 sm:mb-6 md:mb-8">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 flex-shrink-0 animate-diamond-shimmer border-2 border-red-400">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-white mb-0.5 sm:mb-1 text-xl sm:text-2xl md:text-3xl font-bold text-diamond-red truncate animate-red-glow">Doctor Dashboard</h2>
            <p className="text-white text-xs sm:text-sm truncate">Welcome back, <span className="font-semibold text-white">Dr. {currentUser?.name}</span></p>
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
          <span className="hidden sm:inline">Patient Records</span>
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
            activeTab === 'schedule' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('schedule')}
        >
          <span className="hidden sm:inline">My Schedule</span>
          <span className="sm:hidden">Schedule</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'labresults' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('labresults')}
        >
          <span className="hidden sm:inline">Lab Results</span>
          <span className="sm:hidden">Lab</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'consultations' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('consultations')}
        >
          Consultations
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'referrals' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('referrals')}
        >
          Referrals
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'timeline' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('timeline')}
        >
          <span className="hidden sm:inline">History Timeline</span>
          <span className="sm:hidden">Timeline</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'treatment' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('treatment')}
        >
          <span className="hidden sm:inline">Treatment Plans</span>
          <span className="sm:hidden">Plans</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'followup' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('followup')}
        >
          <span className="hidden sm:inline">Follow-Ups</span>
          <span className="sm:hidden">Follow-Up</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'telemedicine' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('telemedicine')}
        >
          <span className="hidden sm:inline">Telemedicine</span>
          <span className="sm:hidden">Tele</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'imaging' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('imaging')}
        >
          <span className="hidden sm:inline">Medical Imaging</span>
          <span className="sm:hidden">Imaging</span>
        </button>
        <button
          className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border-none border-b-[3px] cursor-pointer text-xs sm:text-sm md:text-base transition-all whitespace-nowrap touch-manipulation ${
            activeTab === 'decisions' 
              ? 'text-red-400 border-b-red-500 font-semibold animate-red-glow' 
              : 'text-white border-b-transparent hover:text-red-400'
          }`}
          onClick={() => setActiveTab('decisions')}
        >
          <span className="hidden sm:inline">Clinical Decisions</span>
          <span className="sm:hidden">Decisions</span>
        </button>
      </div>

      <div className="min-h-[300px] sm:min-h-[400px]">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Purpose</h3>
              </div>
              <p className="text-white text-sm sm:text-base leading-relaxed">Manage patient appointments, view patient records, create medical records, and prescribe medications with comprehensive medical tools.</p>
            </div>
            <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-red-600 text-lg sm:text-xl font-bold">Quick Actions</h3>
              </div>
              <div className="flex flex-col gap-2 sm:gap-3">
                <button onClick={() => setActiveTab('appointments')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  View My Appointments
                </button>
                <button onClick={() => setActiveTab('records')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Patient Records
                </button>
                <button onClick={() => setActiveTab('prescriptions')} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white border-none rounded-lg cursor-pointer text-left text-sm sm:text-base hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
                  Prescribe Medication
                </button>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'dashboard' && <DoctorCharts />}
        {activeTab === 'appointments' && <DoctorAppointments />}
        {activeTab === 'records' && <PatientRecords />}
        {activeTab === 'prescriptions' && <Prescriptions />}
        {activeTab === 'schedule' && <DoctorSchedule />}
        {activeTab === 'labresults' && <LabResults />}
        {activeTab === 'consultations' && <ConsultationNotes />}
        {activeTab === 'referrals' && <Referrals />}
        {activeTab === 'timeline' && <PatientHistoryTimeline />}
        {activeTab === 'treatment' && <TreatmentPlans />}
        {activeTab === 'followup' && <FollowUpScheduling />}
        {activeTab === 'telemedicine' && <TelemedicineSessions />}
        {activeTab === 'imaging' && <MedicalImaging />}
        {activeTab === 'decisions' && <ClinicalDecisionSupport />}
      </div>
    </div>
  );
};

export default DoctorDashboard;
