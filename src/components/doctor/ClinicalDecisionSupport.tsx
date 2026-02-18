import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ClinicalDecision } from '../../types';
import { getClinicalDecisionsByDoctorId, saveClinicalDecision } from '../../utils/clinicalDecisionStorage';
import { getUserById } from '../../utils/storage';
import { Patient } from '../../types';

const ClinicalDecisionSupport: React.FC = () => {
  const { currentUser } = useAuth();
  const [decisions, setDecisions] = useState<ClinicalDecision[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    decisionType: 'diagnosis' as ClinicalDecision['decisionType'],
    inputData: '',
    recommendations: '',
    confidence: 75,
  });

  useEffect(() => {
    if (currentUser) {
      loadDecisions();
    }
  }, [currentUser]);

  const loadDecisions = () => {
    if (currentUser) {
      const doctorDecisions = getClinicalDecisionsByDoctorId(currentUser.id);
      setDecisions(doctorDecisions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.patientId) return;

    const decision: ClinicalDecision = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      doctorId: currentUser.id,
      decisionType: formData.decisionType,
      inputData: JSON.parse(formData.inputData || '{}'),
      recommendations: formData.recommendations.split('\n').filter(r => r.trim()),
      confidence: formData.confidence,
      source: 'Clinical Decision Support System',
      createdAt: new Date().toISOString(),
    };

    saveClinicalDecision(decision);
    setShowAddForm(false);
    setFormData({ patientId: '', decisionType: 'diagnosis', inputData: '', recommendations: '', confidence: 75 });
    loadDecisions();
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-400';
    if (confidence >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Clinical Decision Support</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'New Decision'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Create Clinical Decision</h3>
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
                  placeholder="Patient ID"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Decision Type</label>
                <select
                  name="decisionType"
                  value={formData.decisionType}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                >
                  <option value="diagnosis">Diagnosis</option>
                  <option value="treatment">Treatment</option>
                  <option value="medication">Medication</option>
                  <option value="referral">Referral</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Input Data (JSON format)</label>
              <textarea
                name="inputData"
                value={formData.inputData}
                onChange={handleChange}
                rows={4}
                placeholder='{"symptoms": "...", "vitals": "..."}'
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Recommendations (one per line)</label>
              <textarea
                name="recommendations"
                value={formData.recommendations}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Confidence Level: {formData.confidence}%</label>
              <input
                type="range"
                name="confidence"
                value={formData.confidence}
                onChange={handleChange}
                min="0"
                max="100"
                className="w-full"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Create Decision
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {decisions.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No clinical decisions found
          </div>
        ) : (
          decisions.map((decision) => (
            <div
              key={decision.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white capitalize mb-1">
                    {decision.decisionType} Decision
                  </h3>
                  <p className="text-white">Patient: {getPatientName(decision.patientId)}</p>
                </div>
                <div className={`text-lg sm:text-xl font-bold ${getConfidenceColor(decision.confidence)}`}>
                  {decision.confidence}% Confidence
                </div>
              </div>
              <div className="mb-3">
                <h4 className="text-white font-semibold mb-2">Input Data:</h4>
                <pre className="bg-black/30 p-3 rounded-lg text-white text-xs sm:text-sm overflow-x-auto">
                  {JSON.stringify(decision.inputData, null, 2)}
                </pre>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Recommendations:</h4>
                <ul className="list-disc list-inside space-y-1 text-white">
                  {decision.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-white mt-3">
                Created: {new Date(decision.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClinicalDecisionSupport;
