import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PatientDischarge } from '../../types';
import { getDischarges, saveDischarge, updateDischarge } from '../../utils/dischargeStorage';
import { getUsers } from '../../utils/storage';

const PatientDischargeComponent: React.FC = () => {
  const { currentUser } = useAuth();
  const [discharges, setDischarges] = useState<PatientDischarge[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    admittedDate: '',
    dischargeDate: '',
    diagnosis: '',
    treatmentSummary: '',
    dischargeInstructions: '',
    medications: '',
    followUpRequired: false,
    followUpDate: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadDischarges();
  }, []);

  const loadDischarges = () => {
    const allDischarges = getDischarges();
    setDischarges(allDischarges.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.patientId || !formData.admittedDate || !formData.dischargeDate || !formData.diagnosis) {
      setError('Please fill in all required fields');
      return;
    }

    const discharge: PatientDischarge = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      admittedDate: formData.admittedDate,
      dischargeDate: formData.dischargeDate,
      dischargeBy: currentUser?.id || '',
      diagnosis: formData.diagnosis,
      treatmentSummary: formData.treatmentSummary,
      dischargeInstructions: formData.dischargeInstructions,
      medications: formData.medications.split('\n').filter(m => m.trim()),
      followUpRequired: formData.followUpRequired,
      followUpDate: formData.followUpRequired ? formData.followUpDate : undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    saveDischarge(discharge);
    loadDischarges();
    setShowForm(false);
    setFormData({
      patientId: '',
      admittedDate: '',
      dischargeDate: '',
      diagnosis: '',
      treatmentSummary: '',
      dischargeInstructions: '',
      medications: '',
      followUpRequired: false,
      followUpDate: '',
    });
    setSuccess('Discharge record created successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleStatusUpdate = (id: string, status: PatientDischarge['status']) => {
    updateDischarge(id, { status });
    loadDischarges();
  };

  const getPatientName = (patientId: string) => {
    const users = getUsers();
    return users.find(u => u.id === patientId)?.name || 'Unknown';
  };

  const patients = getUsers().filter(u => u.role === 'patient');

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Patient Discharge</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'New Discharge'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}
      {error && (
        <div className="p-3 sm:p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded mb-4 sm:mb-6 animate-shake">
          {error}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Discharge Record</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Patient *</label>
                <select
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Admitted Date *</label>
                <input
                  type="date"
                  name="admittedDate"
                  value={formData.admittedDate}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Discharge Date *</label>
                <input
                  type="date"
                  name="dischargeDate"
                  value={formData.dischargeDate}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Diagnosis *</label>
                <input
                  type="text"
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Treatment Summary</label>
              <textarea
                name="treatmentSummary"
                value={formData.treatmentSummary}
                onChange={handleChange}
                rows={3}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Discharge Instructions</label>
              <textarea
                name="dischargeInstructions"
                value={formData.dischargeInstructions}
                onChange={handleChange}
                rows={3}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Medications (one per line)</label>
              <textarea
                name="medications"
                value={formData.medications}
                onChange={handleChange}
                rows={3}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="followUpRequired"
                checked={formData.followUpRequired}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label className="text-sm sm:text-base text-white">Follow-up required</label>
            </div>
            {formData.followUpRequired && (
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Follow-Up Date</label>
                <input
                  type="date"
                  name="followUpDate"
                  value={formData.followUpDate}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                />
              </div>
            )}
            <button
              type="submit"
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
            >
              Create Discharge Record
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {discharges.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No discharge records found.</p>
          </div>
        ) : (
          discharges.map(discharge => (
            <div key={discharge.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h4 className="text-white text-base sm:text-lg font-bold">{getPatientName(discharge.patientId)}</h4>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                      discharge.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                    }`}>
                      {discharge.status}
                    </span>
                  </div>
                  <p className="text-white text-sm mb-2">Diagnosis: {discharge.diagnosis}</p>
                  <p className="text-xs sm:text-sm text-white mb-2">
                    Admitted: {new Date(discharge.admittedDate).toLocaleDateString()} | 
                    Discharged: {new Date(discharge.dischargeDate).toLocaleDateString()}
                  </p>
                  {discharge.treatmentSummary && (
                    <p className="text-sm text-white mb-2"><strong>Treatment:</strong> {discharge.treatmentSummary}</p>
                  )}
                  {discharge.dischargeInstructions && (
                    <p className="text-sm text-white mb-2"><strong>Instructions:</strong> {discharge.dischargeInstructions}</p>
                  )}
                  {discharge.medications.length > 0 && (
                    <div className="mb-2">
                      <p className="text-sm font-semibold text-white mb-1">Medications:</p>
                      <ul className="list-disc list-inside text-sm text-white">
                        {discharge.medications.map((med, idx) => (
                          <li key={idx}>{med}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {discharge.followUpRequired && discharge.followUpDate && (
                    <p className="text-sm text-white"><strong>Follow-up:</strong> {new Date(discharge.followUpDate).toLocaleDateString()}</p>
                  )}
                </div>
                {discharge.status === 'pending' && (
                  <button
                    onClick={() => handleStatusUpdate(discharge.id, 'completed')}
                    className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                  >
                    Complete
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PatientDischargeComponent;
