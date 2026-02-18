import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MedicationAdminRecord } from '../../types';
import { getMedicationAdminRecordsByNurseId, saveMedicationAdminRecord } from '../../utils/medicationAdminRecordStorage';
import { getUserById } from '../../utils/storage';
import { Patient } from '../../types';

const MedicationAdminRecords: React.FC = () => {
  const { currentUser } = useAuth();
  const [records, setRecords] = useState<MedicationAdminRecord[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    prescriptionId: '',
    medication: '',
    dosage: '',
    route: 'oral' as MedicationAdminRecord['route'],
    patientResponse: '',
    adverseReaction: false,
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      loadRecords();
    }
  }, [currentUser]);

  const loadRecords = () => {
    if (currentUser) {
      const nurseRecords = getMedicationAdminRecordsByNurseId(currentUser.id);
      setRecords(nurseRecords.sort((a, b) => new Date(b.administeredAt).getTime() - new Date(a.administeredAt).getTime()));
    }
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
    if (!currentUser || !formData.patientId || !formData.medication) return;

    const record: MedicationAdminRecord = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      nurseId: currentUser.id,
      prescriptionId: formData.prescriptionId,
      medication: formData.medication,
      dosage: formData.dosage,
      route: formData.route,
      administeredAt: new Date().toISOString(),
      administeredBy: currentUser.id,
      patientResponse: formData.patientResponse,
      adverseReaction: formData.adverseReaction,
      notes: formData.notes,
    };

    saveMedicationAdminRecord(record);
    setShowAddForm(false);
    setFormData({ patientId: '', prescriptionId: '', medication: '', dosage: '', route: 'oral', patientResponse: '', adverseReaction: false, notes: '' });
    loadRecords();
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Medication Administration Records</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Record Administration'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Record Medication Administration</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Patient ID</label>
                <input
                  type="text"
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Prescription ID</label>
                <input
                  type="text"
                  name="prescriptionId"
                  value={formData.prescriptionId}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Medication</label>
                <input
                  type="text"
                  name="medication"
                  value={formData.medication}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Dosage</label>
                <input
                  type="text"
                  name="dosage"
                  value={formData.dosage}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Route</label>
              <select
                name="route"
                value={formData.route}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              >
                <option value="oral">Oral</option>
                <option value="injection">Injection</option>
                <option value="iv">IV</option>
                <option value="topical">Topical</option>
                <option value="inhalation">Inhalation</option>
              </select>
            </div>
            <div>
              <label className="block text-white mb-2">Patient Response</label>
              <textarea
                name="patientResponse"
                value={formData.patientResponse}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="adverseReaction"
                checked={formData.adverseReaction}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label className="text-white">Adverse Reaction Reported</label>
            </div>
            <div>
              <label className="block text-white mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Record Administration
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {records.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No medication administration records found
          </div>
        ) : (
          records.map((record) => (
            <div
              key={record.id}
              className={`glass-diamond p-4 sm:p-6 rounded-xl border ${record.adverseReaction ? 'border-red-500/50' : 'border-red-500/20'}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {record.medication}
                    </h3>
                    {record.adverseReaction && (
                      <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-red-500/20 text-white border border-red-500/30">
                        Adverse Reaction
                      </span>
                    )}
                  </div>
                  <p className="text-white mb-1">Patient: {getPatientName(record.patientId)}</p>
                  <p className="text-white mb-1">Dosage: {record.dosage} via {record.route}</p>
                  {record.patientResponse && (
                    <p className="text-white mb-1">Response: {record.patientResponse}</p>
                  )}
                  {record.notes && (
                    <p className="text-white mb-1">Notes: {record.notes}</p>
                  )}
                  <p className="text-sm text-white">
                    Administered: {new Date(record.administeredAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MedicationAdminRecords;
