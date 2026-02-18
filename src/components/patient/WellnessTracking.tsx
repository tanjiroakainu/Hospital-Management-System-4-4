import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { WellnessEntry } from '../../types';
import { getWellnessEntriesByPatientId, saveWellnessEntry, deleteWellnessEntry } from '../../utils/wellnessStorage';

const WellnessTracking: React.FC = () => {
  const { currentUser } = useAuth();
  const [entries, setEntries] = useState<WellnessEntry[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    entryDate: new Date().toISOString().split('T')[0],
    sleepHours: '',
    exerciseMinutes: '',
    waterIntake: '',
    mood: 'good' as WellnessEntry['mood'],
    energyLevel: 5,
    stressLevel: 5,
    notes: '',
  });

  useEffect(() => {
    if (currentUser) {
      loadEntries();
    }
  }, [currentUser]);

  const loadEntries = () => {
    if (currentUser) {
      const patientEntries = getWellnessEntriesByPatientId(currentUser.id);
      setEntries(patientEntries.sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: parseInt(e.target.value),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const entry: WellnessEntry = {
      id: Date.now().toString(),
      patientId: currentUser.id,
      entryDate: formData.entryDate,
      sleepHours: formData.sleepHours ? parseFloat(formData.sleepHours) : undefined,
      exerciseMinutes: formData.exerciseMinutes ? parseInt(formData.exerciseMinutes) : undefined,
      waterIntake: formData.waterIntake ? parseInt(formData.waterIntake) : undefined,
      mood: formData.mood,
      energyLevel: formData.energyLevel,
      stressLevel: formData.stressLevel,
      notes: formData.notes,
    };

    saveWellnessEntry(entry);
    setShowAddForm(false);
    setFormData({
      entryDate: new Date().toISOString().split('T')[0],
      sleepHours: '',
      exerciseMinutes: '',
      waterIntake: '',
      mood: 'good',
      energyLevel: 5,
      stressLevel: 5,
      notes: '',
    });
    loadEntries();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this wellness entry?')) {
      deleteWellnessEntry(id);
      loadEntries();
    }
  };

  const getMoodColor = (mood: WellnessEntry['mood']) => {
    switch (mood) {
      case 'excellent': return 'text-green-400';
      case 'good': return 'text-blue-400';
      case 'fair': return 'text-yellow-400';
      case 'poor': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Wellness Tracking</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Entry'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Add Wellness Entry</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Date</label>
              <input
                type="date"
                name="entryDate"
                value={formData.entryDate}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-white mb-2">Sleep Hours</label>
                <input
                  type="number"
                  name="sleepHours"
                  value={formData.sleepHours}
                  onChange={handleChange}
                  min="0"
                  max="24"
                  step="0.5"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Exercise (minutes)</label>
                <input
                  type="number"
                  name="exerciseMinutes"
                  value={formData.exerciseMinutes}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2">Water Intake (ml)</label>
                <input
                  type="number"
                  name="waterIntake"
                  value={formData.waterIntake}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2">Mood</label>
              <select
                name="mood"
                value={formData.mood}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
            <div>
              <label className="block text-white mb-2">Energy Level: {formData.energyLevel}/10</label>
              <input
                type="range"
                name="energyLevel"
                value={formData.energyLevel}
                onChange={handleRangeChange}
                min="1"
                max="10"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-white mb-2">Stress Level: {formData.stressLevel}/10</label>
              <input
                type="range"
                name="stressLevel"
                value={formData.stressLevel}
                onChange={handleRangeChange}
                min="1"
                max="10"
                className="w-full"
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
              Add Entry
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {entries.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No wellness entries found
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {new Date(entry.entryDate).toLocaleDateString()}
                    </h3>
                    <span className={`text-base sm:text-lg font-semibold ${getMoodColor(entry.mood)} capitalize`}>
                      {entry.mood}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm sm:text-base">
                    {entry.sleepHours !== undefined && (
                      <p className="text-white">Sleep: {entry.sleepHours} hrs</p>
                    )}
                    {entry.exerciseMinutes !== undefined && (
                      <p className="text-white">Exercise: {entry.exerciseMinutes} min</p>
                    )}
                    {entry.waterIntake !== undefined && (
                      <p className="text-white">Water: {entry.waterIntake} ml</p>
                    )}
                    {entry.energyLevel !== undefined && (
                      <p className="text-white">Energy: {entry.energyLevel}/10</p>
                    )}
                    {entry.stressLevel !== undefined && (
                      <p className="text-white">Stress: {entry.stressLevel}/10</p>
                    )}
                  </div>
                  {entry.notes && (
                    <p className="text-white mt-2">Notes: {entry.notes}</p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(entry.id)}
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

export default WellnessTracking;
