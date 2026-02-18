import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PatientSymptom } from '../../types';
import { getSymptomsByPatientId, saveSymptom, deleteSymptom } from '../../utils/symptomStorage';

const SymptomChecker: React.FC = () => {
  const { currentUser } = useAuth();
  const [symptoms, setSymptoms] = useState<PatientSymptom[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    symptom: '',
    severity: 5,
    duration: '',
    onsetDate: '',
    associatedSymptoms: '',
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      loadSymptoms();
    }
  }, [currentUser]);

  const loadSymptoms = () => {
    if (currentUser) {
      const patientSymptoms = getSymptomsByPatientId(currentUser.id);
      setSymptoms(patientSymptoms.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSeverityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      severity: parseInt(e.target.value),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.symptom) return;

    const symptom: PatientSymptom = {
      id: Date.now().toString(),
      patientId: currentUser.id,
      symptom: formData.symptom,
      severity: formData.severity,
      duration: formData.duration,
      onsetDate: formData.onsetDate,
      associatedSymptoms: formData.associatedSymptoms.split(',').map(s => s.trim()).filter(s => s),
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };

    saveSymptom(symptom);
    setShowAddForm(false);
    setFormData({ symptom: '', severity: 5, duration: '', onsetDate: '', associatedSymptoms: '', notes: '' });
    loadSymptoms();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this symptom record?')) {
      deleteSymptom(id);
      loadSymptoms();
    }
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return 'text-red-400';
    if (severity >= 5) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Symptom Checker</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Record Symptom'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Record Symptom</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Symptom</label>
              <input
                type="text"
                name="symptom"
                value={formData.symptom}
                onChange={handleChange}
                required
                placeholder="e.g., Headache, Fever, etc."
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Severity: {formData.severity}/10</label>
              <input
                type="range"
                name="severity"
                value={formData.severity}
                onChange={handleSeverityChange}
                min="1"
                max="10"
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2">Duration</label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 2 days, 1 week"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Onset Date</label>
                <input
                  type="date"
                  name="onsetDate"
                  value={formData.onsetDate}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Associated Symptoms (comma-separated)</label>
              <input
                type="text"
                name="associatedSymptoms"
                value={formData.associatedSymptoms}
                onChange={handleChange}
                placeholder="e.g., Nausea, Dizziness"
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Record Symptom
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {symptoms.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No symptoms recorded
          </div>
        ) : (
          symptoms.map((symptom) => (
            <div
              key={symptom.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {symptom.symptom}
                    </h3>
                    <span className={`text-lg sm:text-xl font-bold ${getSeverityColor(symptom.severity)}`}>
                      Severity: {symptom.severity}/10
                    </span>
                  </div>
                  <p className="text-white mb-1">Duration: {symptom.duration || 'Not specified'}</p>
                  <p className="text-white mb-1">Onset: {symptom.onsetDate ? new Date(symptom.onsetDate).toLocaleDateString() : 'Not specified'}</p>
                  {symptom.associatedSymptoms && symptom.associatedSymptoms.length > 0 && (
                    <p className="text-white mb-1">
                      Associated: {symptom.associatedSymptoms.join(', ')}
                    </p>
                  )}
                  {symptom.notes && (
                    <p className="text-white mb-1">Notes: {symptom.notes}</p>
                  )}
                  <p className="text-sm text-white">
                    Recorded: {new Date(symptom.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(symptom.id)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;
