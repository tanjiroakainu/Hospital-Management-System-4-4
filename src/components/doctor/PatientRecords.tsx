import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MedicalRecord, Patient } from '../../types';
import { getMedicalRecordsByDoctorId, saveMedicalRecord } from '../../utils/medicalRecordsStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const PatientRecords: React.FC = () => {
  const { currentUser } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [formData, setFormData] = useState({
    diagnosis: '',
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadRecords();
    }
  }, [currentUser]);

  const loadRecords = () => {
    if (currentUser) {
      const doctorRecords = getMedicalRecordsByDoctorId(currentUser.id);
      setRecords(doctorRecords.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id) : [];
  const completedAppointments = appointments.filter(apt => apt.status === 'completed');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedPatientId) return;

    const record: MedicalRecord = {
      id: Date.now().toString(),
      patientId: selectedPatientId,
      doctorId: currentUser.id,
      date: new Date().toISOString().split('T')[0],
      diagnosis: formData.diagnosis,
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };

    saveMedicalRecord(record);
    setSuccess('Medical record created successfully!');
    setShowAddForm(false);
    setFormData({ diagnosis: '', notes: '' });
    setSelectedPatientId('');
    loadRecords();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">Patient Records</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors"
        >
          {showAddForm ? 'Cancel' : 'Add Medical Record'}
        </button>
      </div>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-white mb-4 text-xl font-bold">Create Medical Record</h3>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Select Patient *</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Choose a patient...</option>
              {completedAppointments.map(apt => {
                const patient = getUserById(apt.patientId) as Patient;
                return patient ? (
                  <option key={apt.patientId} value={apt.patientId}>
                    {patient.name} - {apt.appointmentDate}
                  </option>
                ) : null;
              })}
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Diagnosis *</label>
            <input
              type="text"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Medical Notes *</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors">
            Save Record
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4">
        {records.map(record => (
          <div key={record.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-semibold">{getPatientName(record.patientId)}</h4>
                <p className="text-white text-sm">{new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
            <div className="mb-2">
              <span className="font-semibold text-white">Diagnosis: </span>
              <span className="text-white">{record.diagnosis}</span>
            </div>
            <div>
              <span className="font-semibold text-white">Notes: </span>
              <span className="text-white">{record.notes}</span>
            </div>
          </div>
        ))}
        {records.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No medical records found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientRecords;
