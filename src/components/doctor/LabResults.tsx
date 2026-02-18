import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LabResult, Patient } from '../../types';
import { getLabResultsByDoctorId, saveLabResult } from '../../utils/labResultsStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const LabResults: React.FC = () => {
  const { currentUser } = useAuth();
  const [results, setResults] = useState<LabResult[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [formData, setFormData] = useState({
    testName: '',
    testType: '',
    result: '',
    normalRange: '',
    status: 'normal' as 'normal' | 'abnormal' | 'critical',
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadResults();
    }
  }, [currentUser]);

  const loadResults = () => {
    if (currentUser) {
      const doctorResults = getLabResultsByDoctorId(currentUser.id);
      setResults(doctorResults.sort((a, b) => new Date(b.testDate).getTime() - new Date(a.testDate).getTime()));
    }
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id) : [];
  const completedAppointments = appointments.filter(apt => apt.status === 'completed');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedPatientId) return;

    const labResult: LabResult = {
      id: Date.now().toString(),
      patientId: selectedPatientId,
      doctorId: currentUser.id,
      testName: formData.testName,
      testDate: new Date().toISOString(),
      results: formData.result,
      normalRange: formData.normalRange,
      status: formData.status === 'critical' ? 'abnormal' : formData.status === 'normal' ? 'completed' : formData.status,
      notes: formData.notes || undefined,
      createdAt: new Date().toISOString(),
    };

    saveLabResult(labResult);
    setSuccess('Lab result added successfully!');
    setShowAddForm(false);
    setFormData({
      testName: '',
      testType: '',
      result: '',
      normalRange: '',
      status: 'normal',
      notes: '',
    });
    setSelectedPatientId('');
    loadResults();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'abnormal': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'critical': return 'bg-red-500/20 text-white border border-red-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Lab Results</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Lab Result'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Lab Result</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Patient *</label>
              <select
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Test Name *</label>
                <input
                  type="text"
                  name="testName"
                  value={formData.testName}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Test Type *</label>
                <input
                  type="text"
                  name="testType"
                  value={formData.testType}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Result *</label>
                <input
                  type="text"
                  name="result"
                  value={formData.result}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Normal Range *</label>
                <input
                  type="text"
                  name="normalRange"
                  value={formData.normalRange}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                >
                  <option value="normal">Normal</option>
                  <option value="abnormal">Abnormal</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
            >
              Save Lab Result
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {results.map(result => (
          <div key={result.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{getPatientName(result.patientId)}</h4>
                <p className="text-white text-sm">
                  {new Date(result.testDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(result.status)}`}>
                {result.status.toUpperCase()}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-semibold text-white">Test Name: </span>
                <span className="text-white">{result.testName}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Results: </span>
                <span className="text-white">{result.results}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Normal Range: </span>
                <span className="text-white">{result.normalRange}</span>
              </div>
            </div>
            {result.notes && (
              <div className="mt-4 pt-4 border-t border-red-500/30">
                <span className="font-semibold text-white">Notes: </span>
                <span className="text-white">{result.notes}</span>
              </div>
            )}
          </div>
        ))}
        {results.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No lab results found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabResults;
