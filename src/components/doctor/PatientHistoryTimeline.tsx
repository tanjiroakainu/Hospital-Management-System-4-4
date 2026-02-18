import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getMedicalRecords } from '../../utils/medicalRecordsStorage';
import { getAppointments } from '../../utils/appointmentStorage';
import { getPrescriptions } from '../../utils/prescriptionsStorage';
import { getLabResults } from '../../utils/labResultsStorage';
import { getUsers } from '../../utils/storage';

interface TimelineItem {
  id: string;
  type: 'appointment' | 'record' | 'prescription' | 'lab';
  date: string;
  title: string;
  description: string;
  data: any;
}

const PatientHistoryTimeline: React.FC = () => {
  const { currentUser } = useAuth();
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'appointment' | 'record' | 'prescription' | 'lab'>('all');

  useEffect(() => {
    if (selectedPatientId) {
      loadTimeline();
    }
  }, [selectedPatientId, filter]);

  const loadTimeline = () => {
    const items: TimelineItem[] = [];

    // Appointments
    if (filter === 'all' || filter === 'appointment') {
      const appointments = getAppointments().filter(a => a.patientId === selectedPatientId && a.doctorId === currentUser?.id);
      appointments.forEach(apt => {
        items.push({
          id: apt.id,
          type: 'appointment',
          date: `${apt.appointmentDate} ${apt.appointmentTime}`,
          title: `Appointment - ${apt.status}`,
          description: apt.reason,
          data: apt,
        });
      });
    }

    // Medical Records
    if (filter === 'all' || filter === 'record') {
      const records = getMedicalRecords().filter(r => r.patientId === selectedPatientId && r.doctorId === currentUser?.id);
      records.forEach(record => {
        items.push({
          id: record.id,
          type: 'record',
          date: record.date,
          title: `Medical Record - ${record.diagnosis}`,
          description: record.notes,
          data: record,
        });
      });
    }

    // Prescriptions
    if (filter === 'all' || filter === 'prescription') {
      const prescriptions = getPrescriptions().filter(p => p.patientId === selectedPatientId && p.doctorId === currentUser?.id);
      prescriptions.forEach(pres => {
        items.push({
          id: pres.id,
          type: 'prescription',
          date: pres.prescribedDate,
          title: `Prescription - ${pres.medication}`,
          description: `${pres.dosage}, ${pres.frequency}, ${pres.duration}`,
          data: pres,
        });
      });
    }

    // Lab Results
    if (filter === 'all' || filter === 'lab') {
      const labs = getLabResults().filter(l => l.patientId === selectedPatientId && l.doctorId === currentUser?.id);
      labs.forEach(lab => {
        items.push({
          id: lab.id,
          type: 'lab',
          date: lab.testDate,
          title: `Lab Result - ${lab.testName}`,
          description: `Result: ${lab.results} (${lab.status})`,
          data: lab,
        });
      });
    }

    // Sort by date
    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setTimeline(items);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'appointment':
        return (
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'record':
        return (
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case 'prescription':
        return (
          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
      case 'lab':
        return (
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'appointment': return 'border-blue-500 bg-black/30 backdrop-blur-sm';
      case 'record': return 'border-green-500 bg-black/30 backdrop-blur-sm';
      case 'prescription': return 'border-purple-500 bg-black/30 backdrop-blur-sm';
      case 'lab': return 'border-orange-500 bg-black/30 backdrop-blur-sm';
      default: return 'border-gray-500 bg-black/30 backdrop-blur-sm';
    }
  };

  const patients = getUsers().filter(u => u.role === 'patient');

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Patient History Timeline</h2>
      </div>

      <div className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Select Patient</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            >
              <option value="">Select a patient</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Filter</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            >
              <option value="all">All</option>
              <option value="appointment">Appointments</option>
              <option value="record">Medical Records</option>
              <option value="prescription">Prescriptions</option>
              <option value="lab">Lab Results</option>
            </select>
          </div>
        </div>
      </div>

      {!selectedPatientId ? (
        <div className="text-center py-8 sm:py-12 text-white">
          <p>Please select a patient to view their history timeline.</p>
        </div>
      ) : timeline.length === 0 ? (
        <div className="text-center py-8 sm:py-12 text-white">
          <p>No history found for this patient.</p>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          <div className="space-y-4 sm:space-y-6">
            {timeline.map((item) => (
              <div key={item.id} className="relative pl-8 sm:pl-12">
                <div className={`absolute left-2 sm:left-4 top-2 p-2 rounded-full border-2 ${getTypeColor(item.type)}`}>
                  {getTypeIcon(item.type)}
                </div>
                <div className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4">
                    <div className="flex-1">
                      <h4 className="text-white text-base sm:text-lg font-bold mb-1 sm:mb-2">{item.title}</h4>
                      <p className="text-white text-sm mb-2">{item.description}</p>
                      <p className="text-xs sm:text-sm text-white">
                        {new Date(item.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientHistoryTimeline;
