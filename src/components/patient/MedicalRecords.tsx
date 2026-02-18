import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MedicalRecord, Doctor } from '../../types';
import { getMedicalRecordsByPatientId } from '../../utils/medicalRecordsStorage';
import { getUserById } from '../../utils/storage';

const MedicalRecords: React.FC = () => {
  const { currentUser } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);

  useEffect(() => {
    if (currentUser) {
      loadRecords();
    }
  }, [currentUser]);

  const loadRecords = () => {
    if (currentUser) {
      const patientRecords = getMedicalRecordsByPatientId(currentUser.id);
      setRecords(patientRecords.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  const getDoctorName = (doctorId: string): string => {
    const doctor = getUserById(doctorId) as Doctor;
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <h2 className="text-white mb-8 text-2xl font-bold">My Medical Records</h2>

      <div className="flex flex-col gap-4">
        {records.map(record => (
          <div key={record.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-semibold">{getDoctorName(record.doctorId)}</h4>
                <p className="text-white text-sm">
                  {new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="mb-2">
              <span className="font-semibold text-white">Diagnosis: </span>
              <span className="text-white">{record.diagnosis}</span>
            </div>
            <div>
              <span className="font-semibold text-white">Medical Notes: </span>
              <span className="text-white">{record.notes}</span>
            </div>
          </div>
        ))}
        {records.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No medical records available.</p>
            <p className="mt-2">Your medical records will appear here after doctor consultations.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecords;
