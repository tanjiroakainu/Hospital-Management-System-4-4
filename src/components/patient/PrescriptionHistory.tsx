import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Prescription, Doctor } from '../../types';
import { getPrescriptionsByPatientId } from '../../utils/prescriptionsStorage';
import { getUserById } from '../../utils/storage';

const PrescriptionHistory: React.FC = () => {
  const { currentUser } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    if (currentUser) {
      loadPrescriptions();
    }
  }, [currentUser, filterStatus]);

  const loadPrescriptions = () => {
    if (currentUser) {
      let patientPrescriptions = getPrescriptionsByPatientId(currentUser.id);
      
      if (filterStatus !== 'all') {
        patientPrescriptions = patientPrescriptions.filter(p => p.status === filterStatus);
      }

      setPrescriptions(patientPrescriptions.sort((a, b) => new Date(b.prescribedDate).getTime() - new Date(a.prescribedDate).getTime()));
    }
  };

  const getDoctorName = (doctorId: string): string => {
    const doctor = getUserById(doctorId) as Doctor;
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">Prescription History</h2>
        <div className="flex items-center gap-2">
          <label className="text-white font-medium">Filter:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target border border-gray-300 rounded text-base"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {prescriptions.map(prescription => (
          <div key={prescription.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-semibold">{getDoctorName(prescription.doctorId)}</h4>
                <p className="text-white text-sm">
                  Prescribed: {new Date(prescription.prescribedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                prescription.status === 'active' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                prescription.status === 'completed' ? 'bg-black/20 backdrop-blur-sm text-white' :
                'bg-red-500/20 text-white border border-red-500/30'
              }`}>
                {prescription.status}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-semibold text-white">Medication: </span>
                <span className="text-white">{prescription.medication}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Dosage: </span>
                <span className="text-white">{prescription.dosage}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Frequency: </span>
                <span className="text-white">{prescription.frequency}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Duration: </span>
                <span className="text-white">{prescription.duration}</span>
              </div>
            </div>
            {prescription.instructions && (
              <div className="mt-4">
                <span className="font-semibold text-white">Instructions: </span>
                <span className="text-white">{prescription.instructions}</span>
              </div>
            )}
          </div>
        ))}
        {prescriptions.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No prescriptions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionHistory;
