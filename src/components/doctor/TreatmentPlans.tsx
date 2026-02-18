import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { TreatmentPlan } from '../../types';
import { getTreatmentPlansByDoctorId, saveTreatmentPlan, updateTreatmentPlan, deleteTreatmentPlan } from '../../utils/treatmentPlanStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUsers } from '../../utils/storage';

const TreatmentPlans: React.FC = () => {
  const { currentUser } = useAuth();
  const [plans, setPlans] = useState<TreatmentPlan[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    title: '',
    diagnosis: '',
    goals: '',
    interventions: '',
    endDate: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadPlans();
    }
  }, [currentUser]);

  const loadPlans = () => {
    if (currentUser) {
      const doctorPlans = getTreatmentPlansByDoctorId(currentUser.id);
      setPlans(doctorPlans.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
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
    setError('');

    if (!formData.patientId || !formData.title || !formData.diagnosis) {
      setError('Please fill in all required fields');
      return;
    }

    const plan: TreatmentPlan = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      doctorId: currentUser?.id || '',
      title: formData.title,
      diagnosis: formData.diagnosis,
      goals: formData.goals.split('\n').filter(g => g.trim()),
      interventions: formData.interventions.split('\n').filter(i => i.trim()),
      startDate: new Date().toISOString().split('T')[0],
      endDate: formData.endDate || undefined,
      status: 'active',
      progress: 0,
      createdAt: new Date().toISOString(),
    };

    saveTreatmentPlan(plan);
    loadPlans();
    setShowForm(false);
    setFormData({ patientId: '', title: '', diagnosis: '', goals: '', interventions: '', endDate: '' });
    setSuccess('Treatment plan created successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleProgressUpdate = (id: string, progress: number) => {
    updateTreatmentPlan(id, { progress });
    loadPlans();
  };

  const handleStatusUpdate = (id: string, status: TreatmentPlan['status']) => {
    updateTreatmentPlan(id, { status });
    loadPlans();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this treatment plan?')) {
      deleteTreatmentPlan(id);
      loadPlans();
    }
  };

  const getPatientName = (patientId: string) => {
    const users = getUsers();
    return users.find(u => u.id === patientId)?.name || 'Unknown';
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id) : [];
  const patients = getUsers().filter(u => u.role === 'patient' && appointments.some(a => a.patientId === u.id && a.status === 'completed'));

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Treatment Plans</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'New Plan'}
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
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Treatment Plan</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Patient *</label>
                <select
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Diagnosis *</label>
              <input
                type="text"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Goals (one per line)</label>
              <textarea
                name="goals"
                value={formData.goals}
                onChange={handleChange}
                rows={4}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                placeholder="Goal 1&#10;Goal 2&#10;Goal 3"
              />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Interventions (one per line)</label>
              <textarea
                name="interventions"
                value={formData.interventions}
                onChange={handleChange}
                rows={4}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                placeholder="Intervention 1&#10;Intervention 2&#10;Intervention 3"
              />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">End Date (Optional)</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
            >
              Create Plan
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {plans.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No treatment plans found.</p>
          </div>
        ) : (
          plans.map(plan => (
            <div key={plan.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h4 className="text-white text-base sm:text-lg font-bold">{plan.title}</h4>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                      plan.status === 'active' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                      plan.status === 'completed' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                      'bg-black/20 backdrop-blur-sm text-white'
                    }`}>
                      {plan.status}
                    </span>
                  </div>
                  <p className="text-white text-sm mb-2">Patient: {getPatientName(plan.patientId)}</p>
                  <p className="text-white text-sm mb-2">Diagnosis: {plan.diagnosis}</p>
                  {plan.goals.length > 0 && (
                    <div className="mb-2">
                      <p className="text-sm font-semibold text-white mb-1">Goals:</p>
                      <ul className="list-disc list-inside text-sm text-white space-y-1">
                        {plan.goals.map((goal, idx) => (
                          <li key={idx}>{goal}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {plan.interventions.length > 0 && (
                    <div className="mb-2">
                      <p className="text-sm font-semibold text-white mb-1">Interventions:</p>
                      <ul className="list-disc list-inside text-sm text-white space-y-1">
                        {plan.interventions.map((intervention, idx) => (
                          <li key={idx}>{intervention}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-white">Progress:</span>
                      <span className="text-sm font-semibold text-white">{plan.progress}%</span>
                    </div>
                    <div className="w-full bg-black/40 backdrop-blur-sm rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-red-500 to-red-700 h-2 rounded-full transition-all"
                        style={{ width: `${plan.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:gap-3">
                  {plan.status === 'active' && (
                    <>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={plan.progress}
                        onChange={(e) => handleProgressUpdate(plan.id, parseInt(e.target.value))}
                        className="w-full sm:w-32"
                      />
                      <button
                        onClick={() => handleStatusUpdate(plan.id, 'completed')}
                        className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                      >
                        Complete
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(plan.id)}
                    className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TreatmentPlans;
