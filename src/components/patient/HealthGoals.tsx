import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { HealthGoal } from '../../types';
import { getHealthGoalsByPatientId, saveHealthGoal, updateHealthGoal, deleteHealthGoal } from '../../utils/healthGoalStorage';

const HealthGoals: React.FC = () => {
  const { currentUser } = useAuth();
  const [goals, setGoals] = useState<HealthGoal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetDate: '',
    currentValue: '',
    targetValue: '',
    unit: '',
    category: 'other' as HealthGoal['category'],
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadGoals();
    }
  }, [currentUser]);

  const loadGoals = () => {
    if (currentUser) {
      const patientGoals = getHealthGoalsByPatientId(currentUser.id);
      setGoals(patientGoals.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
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
    const currentVal = formData.currentValue ? parseFloat(formData.currentValue) : undefined;
    const targetVal = parseFloat(formData.targetValue);
    const progress = currentVal !== undefined ? Math.min(100, Math.max(0, (currentVal / targetVal) * 100)) : 0;

    const goal: HealthGoal = {
      id: Date.now().toString(),
      patientId: currentUser?.id || '',
      title: formData.title,
      description: formData.description,
      targetDate: formData.targetDate,
      currentValue: currentVal,
      targetValue: targetVal,
      unit: formData.unit,
      category: formData.category,
      status: 'active',
      progress: progress,
      createdAt: new Date().toISOString(),
    };

    saveHealthGoal(goal);
    loadGoals();
    setShowForm(false);
    setFormData({ title: '', description: '', targetDate: '', currentValue: '', targetValue: '', unit: '', category: 'other' });
    setSuccess('Health goal created successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleProgressUpdate = (id: string, currentValue: number) => {
    const goal = goals.find(g => g.id === id);
    if (goal) {
      const progress = Math.min(100, Math.max(0, (currentValue / goal.targetValue) * 100));
      const status = progress >= 100 ? 'completed' : 'active';
      updateHealthGoal(id, { currentValue, progress, status, completedAt: status === 'completed' ? new Date().toISOString() : undefined });
      loadGoals();
    }
  };

  const handleStatusUpdate = (id: string, status: HealthGoal['status']) => {
    updateHealthGoal(id, { status, completedAt: status === 'completed' ? new Date().toISOString() : undefined });
    loadGoals();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this health goal?')) {
      deleteHealthGoal(id);
      loadGoals();
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Health Goals</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'New Goal'}
        </button>
      </div>

      {success && (
        <div className="p-3 sm:p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded mb-4 sm:mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showForm && (
        <div className="glass-diamond p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6 md:mb-8">
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Health Goal</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Title *</label>
                <input name="title" value={formData.title} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500">
                  <option value="weight">Weight</option>
                  <option value="exercise">Exercise</option>
                  <option value="medication">Medication</option>
                  <option value="diet">Diet</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Current Value</label>
                <input type="number" step="0.1" name="currentValue" value={formData.currentValue} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Target Value *</label>
                <input type="number" step="0.1" name="targetValue" value={formData.targetValue} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Unit</label>
                <input name="unit" value={formData.unit} onChange={handleChange} placeholder="e.g., lbs, kg, minutes" className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Target Date *</label>
                <input type="date" name="targetDate" value={formData.targetDate} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
            </div>
            <button type="submit" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
              Create Goal
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {goals.map(goal => (
          <div key={goal.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                  <h4 className="text-white text-base sm:text-lg font-bold">{goal.title}</h4>
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border ${
                    goal.status === 'active' ? 'bg-black/30 backdrop-blur-sm/20 text-green-300 border-green-500/30' :
                    goal.status === 'completed' ? 'bg-black/30 backdrop-blur-sm/20 text-blue-300 border-blue-500/30' :
                    'bg-black/20 backdrop-blur-sm text-white border-red-500/30'
                  }`}>{goal.status}</span>
                  <span className="px-2 sm:px-3 py-1 bg-black/30 backdrop-blur-sm/20 text-purple-300 border border-purple-500/30 rounded-full text-xs sm:text-sm font-semibold">{goal.category}</span>
                </div>
                {goal.description && <p className="text-sm text-white mb-2">{goal.description}</p>}
                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-white">Progress:</span>
                    <span className="text-sm font-semibold text-white">{goal.progress.toFixed(0)}%</span>
                    {goal.currentValue !== undefined && (
                      <span className="text-sm text-white">
                        ({goal.currentValue} {goal.unit} / {goal.targetValue} {goal.unit})
                      </span>
                    )}
                  </div>
                  <div className="w-full bg-black/40 backdrop-blur-sm rounded-full h-2">
                    <div className="bg-gradient-to-r from-red-500 to-red-700 h-2 rounded-full transition-all" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                </div>
                <p className="text-xs text-white">Target Date: {new Date(goal.targetDate).toLocaleDateString()}</p>
              </div>
              <div className="flex flex-col gap-2 sm:gap-3">
                {goal.status === 'active' && goal.currentValue !== undefined && (
                  <input
                    type="number"
                    step="0.1"
                    value={goal.currentValue}
                    onChange={(e) => handleProgressUpdate(goal.id, parseFloat(e.target.value))}
                    className="w-full sm:w-24 px-2 sm:px-3 py-1.5 text-sm border border-red-500/30 rounded-lg focus:outline-none focus:border-green-500"
                    placeholder="Update"
                  />
                )}
                {goal.status === 'active' && (
                  <button onClick={() => handleStatusUpdate(goal.id, 'completed')} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white rounded-lg text-xs sm:text-sm hover:bg-green-600 transition-all touch-manipulation">
                    Complete
                  </button>
                )}
                <button onClick={() => handleDelete(goal.id)} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white rounded-lg text-xs sm:text-sm hover:bg-red-600 transition-all touch-manipulation">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {goals.length === 0 && (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No health goals found. Create your first goal above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthGoals;
