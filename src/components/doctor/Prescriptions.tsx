import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Prescription, Patient } from '../../types';
import { getPrescriptionsByDoctorId, savePrescription } from '../../utils/prescriptionsStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const Prescriptions: React.FC = () => {
  const { currentUser } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [formData, setFormData] = useState({
    medication: '',
    dosage: '',
    frequency: '',
    duration: '',
    instructions: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadPrescriptions();
    }
  }, [currentUser]);

  const loadPrescriptions = () => {
    if (currentUser) {
      const doctorPrescriptions = getPrescriptionsByDoctorId(currentUser.id);
      setPrescriptions(doctorPrescriptions.sort((a, b) => new Date(b.prescribedDate).getTime() - new Date(a.prescribedDate).getTime()));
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

    const prescription: Prescription = {
      id: Date.now().toString(),
      medicalRecordId: '',
      patientId: selectedPatientId,
      doctorId: currentUser.id,
      medication: formData.medication,
      dosage: formData.dosage,
      frequency: formData.frequency,
      duration: formData.duration,
      instructions: formData.instructions || undefined,
      prescribedDate: new Date().toISOString(),
      status: 'active',
    };

    savePrescription(prescription);
    setSuccess('Prescription created successfully!');
    setShowAddForm(false);
    setFormData({ medication: '', dosage: '', frequency: '', duration: '', instructions: '' });
    setSelectedPatientId('');
    loadPrescriptions();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">Prescriptions</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors"
        >
          {showAddForm ? 'Cancel' : 'Prescribe Medication'}
        </button>
      </div>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-white mb-4 text-xl font-bold">New Prescription</h3>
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
                    {patient.name}
                  </option>
                ) : null;
              })}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block mb-2 text-white font-medium">Medication *</label>
              <input
                type="text"
                name="medication"
                value={formData.medication}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Dosage *</label>
              <input
                type="text"
                name="dosage"
                value={formData.dosage}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Frequency *</label>
              <input
                type="text"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                placeholder="e.g., Twice daily"
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-white font-medium">Duration *</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 7 days"
                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Instructions</label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>
          <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors">
            Create Prescription
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4">
        {prescriptions.map(prescription => (
          <div key={prescription.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-semibold">{getPatientName(prescription.patientId)}</h4>
                <p className="text-white text-sm">
                  Prescribed: {new Date(prescription.prescribedDate).toLocaleDateString()}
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
              <div className="mt-2">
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

export default Prescriptions;
