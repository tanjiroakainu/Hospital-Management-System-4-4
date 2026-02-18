import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { CarePlan } from '../../types';
import { getCarePlansByNurseId, saveCarePlan, updateCarePlan, deleteCarePlan } from '../../utils/carePlanStorage';
import { getUsers } from '../../utils/storage';

const CarePlans: React.FC = () => {
  const { currentUser } = useAuth();
  const [plans, setPlans] = useState<CarePlan[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    title: '',
    diagnosis: '',
    goals: '',
    interventions: '',
    evaluation: '',
    reviewDate: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadPlans();
    }
  }, [currentUser]);

  const loadPlans = () => {
    if (currentUser) {
      const nursePlans = getCarePlansByNurseId(currentUser.id);
      setPlans(nursePlans.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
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
    const plan: CarePlan = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      nurseId: currentUser?.id || '',
      title: formData.title,
      diagnosis: formData.diagnosis,
      goals: formData.goals.split('\n').filter(g => g.trim()),
      interventions: formData.interventions.split('\n').filter(i => i.trim()),
      evaluation: formData.evaluation,
      startDate: new Date().toISOString().split('T')[0],
      reviewDate: formData.reviewDate,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    saveCarePlan(plan);
    loadPlans();
    setShowForm(false);
    setFormData({ patientId: '', title: '', diagnosis: '', goals: '', interventions: '', evaluation: '', reviewDate: '' });
    setSuccess('Care plan created successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleStatusUpdate = (id: string, status: CarePlan['status']) => {
    updateCarePlan(id, { status });
    loadPlans();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this care plan?')) {
      deleteCarePlan(id);
      loadPlans();
    }
  };

  const getPatientName = (patientId: string) => {
    const users = getUsers();
    return users.find(u => u.id === patientId)?.name || 'Unknown';
  };

  const patients = getUsers().filter(u => u.role === 'patient');

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Care Plans</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'New Plan'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Care Plan</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Patient</label>
                <select name="patientId" value={formData.patientId} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required>
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Title</label>
                <input name="title" value={formData.title} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Diagnosis</label>
              <input name="diagnosis" value={formData.diagnosis} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Goals (one per line)</label>
              <textarea name="goals" value={formData.goals} onChange={handleChange} rows={3} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Interventions (one per line)</label>
              <textarea name="interventions" value={formData.interventions} onChange={handleChange} rows={3} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Evaluation</label>
              <textarea name="evaluation" value={formData.evaluation} onChange={handleChange} rows={3} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Review Date</label>
              <input type="date" name="reviewDate" value={formData.reviewDate} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-purple-500" required />
            </div>
            <button type="submit" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
              Create Plan
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {plans.map(plan => (
          <div key={plan.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
              <div className="flex-1">
                <h4 className="text-white text-base sm:text-lg font-bold mb-2">{plan.title}</h4>
                <p className="text-sm text-white mb-2">Patient: {getPatientName(plan.patientId)}</p>
                <p className="text-sm text-white mb-2">Diagnosis: {plan.diagnosis}</p>
                {plan.goals.length > 0 && (
                  <div className="mb-2">
                    <p className="text-sm font-semibold text-white mb-1">Goals:</p>
                    <ul className="list-disc list-inside text-sm text-white">
                      {plan.goals.map((goal, idx) => <li key={idx}>{goal}</li>)}
                    </ul>
                  </div>
                )}
                <p className="text-xs text-white">Review Date: {new Date(plan.reviewDate).toLocaleDateString()}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                  plan.status === 'active' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-black/20 backdrop-blur-sm text-white'
                }`}>{plan.status}</span>
                <button onClick={() => handleStatusUpdate(plan.id, plan.status === 'active' ? 'completed' : 'active')} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white rounded-lg text-xs sm:text-sm hover:bg-blue-600 transition-all touch-manipulation">
                  {plan.status === 'active' ? 'Complete' : 'Reactivate'}
                </button>
                <button onClick={() => handleDelete(plan.id)} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white rounded-lg text-xs sm:text-sm hover:bg-red-600 transition-all touch-manipulation">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {plans.length === 0 && (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No care plans found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarePlans;
