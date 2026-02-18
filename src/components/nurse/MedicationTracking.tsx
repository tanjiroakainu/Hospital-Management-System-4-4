import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MedicationAdministration, Prescription, Patient } from '../../types';
import { getMedicationAdministrationsByNurseId, saveMedicationAdministration, updateMedicationStatus } from '../../utils/medicationStorage';
import { getPrescriptions } from '../../utils/prescriptionsStorage';
import { getUserById } from '../../utils/storage';

const MedicationTracking: React.FC = () => {
  const { currentUser } = useAuth();
  const [medications, setMedications] = useState<MedicationAdministration[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    prescriptionId: '',
    scheduledTime: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadMedications();
      loadPrescriptions();
    }
  }, [currentUser]);

  const loadMedications = () => {
    if (currentUser) {
      const nurseMedications = getMedicationAdministrationsByNurseId(currentUser.id);
      setMedications(nurseMedications.sort((a, b) => new Date(a.administeredAt).getTime() - new Date(b.administeredAt).getTime()));
    }
  };

  const loadPrescriptions = () => {
    const allPrescriptions = getPrescriptions();
    setPrescriptions(allPrescriptions.filter(p => p.status === 'active'));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.prescriptionId) return;

    const prescription = prescriptions.find(p => p.id === formData.prescriptionId);
    if (!prescription) return;

    const medication: MedicationAdministration = {
      id: Date.now().toString(),
      prescriptionId: formData.prescriptionId,
      patientId: prescription.patientId,
      nurseId: currentUser.id,
      medication: prescription.medication,
      dosage: prescription.dosage,
      administeredAt: formData.scheduledTime,
      route: 'oral',
    };

    saveMedicationAdministration(medication);
    setSuccess('Medication schedule created successfully!');
    setShowAddForm(false);
    setFormData({ prescriptionId: '', scheduledTime: '' });
    loadMedications();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleAdminister = (id: string) => {
    if (window.confirm('Mark this medication as administered?')) {
      updateMedicationStatus(id, new Date().toISOString());
      loadMedications();
    }
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getPrescriptionDetails = (prescriptionId: string): Prescription | undefined => {
    return prescriptions.find(p => p.id === prescriptionId);
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Medication Tracking</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Schedule Medication'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">Schedule Medication Administration</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Prescription *</label>
              <select
                name="prescriptionId"
                value={formData.prescriptionId}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              >
                <option value="">Choose a prescription...</option>
                {prescriptions.map(prescription => {
                  const patient = getUserById(prescription.patientId) as Patient;
                  return patient ? (
                    <option key={prescription.id} value={prescription.id}>
                      {patient.name} - {prescription.medication} ({prescription.frequency})
                    </option>
                  ) : null;
                })}
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Scheduled Time *</label>
              <input
                type="datetime-local"
                name="scheduledTime"
                value={formData.scheduledTime}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Schedule Medication
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {medications.map(medication => {
          const prescription = getPrescriptionDetails(medication.prescriptionId);
          return (
            <div key={medication.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white text-lg font-bold">{getPatientName(medication.patientId)}</h4>
                  {prescription && (
                    <p className="text-white text-sm">
                      {prescription.medication} - {prescription.dosage}
                    </p>
                  )}
                </div>
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-500/20 text-green-300 border border-green-500/30">
                  Administered
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="font-semibold text-white">Administered: </span>
                  <span className="text-white">
                    {new Date(medication.administeredAt).toLocaleString()}
                  </span>
                </div>
              </div>
              {(
                <button
                  onClick={() => handleAdminister(medication.id)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Mark as Administered
                </button>
              )}
            </div>
          );
        })}
        {medications.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No medication schedules found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationTracking;
