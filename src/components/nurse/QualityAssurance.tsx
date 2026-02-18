import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { QualityChecklist } from '../../types';
import { getQualityChecklistsByNurseId, saveQualityChecklist, deleteQualityChecklist } from '../../utils/qualityChecklistStorage';

const QualityAssurance: React.FC = () => {
  const { currentUser } = useAuth();
  const [checklists, setChecklists] = useState<QualityChecklist[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    checklistType: 'patient-care' as QualityChecklist['checklistType'],
    items: [''] as string[],
  });

  useEffect(() => {
    if (currentUser) {
      loadChecklists();
    }
  }, [currentUser]);

  const loadChecklists = () => {
    if (currentUser) {
      const nurseChecklists = getQualityChecklistsByNurseId(currentUser.id);
      setChecklists(nurseChecklists.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...formData.items];
    newItems[index] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({ ...formData, items: [...formData.items, ''] });
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || formData.items.filter(i => i.trim()).length === 0) return;

    const checklist: QualityChecklist = {
      id: Date.now().toString(),
      nurseId: currentUser.id,
      checklistType: formData.checklistType,
      items: formData.items.filter(i => i.trim()).map((desc, idx) => ({
        id: `${Date.now()}-${idx}`,
        description: desc,
        completed: false,
      })),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    saveQualityChecklist(checklist);
    setShowAddForm(false);
    setFormData({ checklistType: 'patient-care', items: [''] });
    loadChecklists();
  };

  const toggleItem = (checklistId: string, itemId: string) => {
    const checklist = checklists.find(c => c.id === checklistId);
    if (checklist) {
      const item = checklist.items.find(i => i.id === itemId);
      if (item) {
        item.completed = !item.completed;
        const allCompleted = checklist.items.every(i => i.completed);
        checklist.status = allCompleted ? 'completed' : 'pending';
        if (allCompleted) {
          checklist.completedAt = new Date().toISOString();
        }
        saveQualityChecklist(checklist);
        loadChecklists();
      }
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this checklist?')) {
      deleteQualityChecklist(id);
      loadChecklists();
    }
  };

  const getStatusColor = (status: QualityChecklist['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-gray-500/20 text-white border border-gray-500/30';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Quality Assurance Checklists</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Create Checklist'}
        </button>
      </div>

      {showAddForm && (
        <div className="glass-diamond p-6 rounded-xl mb-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Create Quality Checklist</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white mb-2">Checklist Type</label>
              <select
                name="checklistType"
                value={formData.checklistType}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
              >
                <option value="patient-care">Patient Care</option>
                <option value="medication">Medication</option>
                <option value="documentation">Documentation</option>
                <option value="safety">Safety</option>
              </select>
            </div>
            <div>
              <label className="block text-white mb-2">Checklist Items</label>
              {formData.items.map((item, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                    placeholder={`Item ${index + 1}`}
                    className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
                  />
                  {formData.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="px-3 py-2 bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addItem}
                className="mt-2 px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-lg hover:bg-blue-500/30"
              >
                Add Item
              </button>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all"
            >
              Create Checklist
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {checklists.length === 0 ? (
          <div className="glass-diamond p-8 text-center text-white rounded-xl">
            No quality checklists found
          </div>
        ) : (
          checklists.map((checklist) => (
            <div
              key={checklist.id}
              className="glass-diamond p-4 sm:p-6 rounded-xl border border-red-500/20"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white capitalize">
                      {checklist.checklistType.replace('-', ' ')} Checklist
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(checklist.status)}`}>
                      {checklist.status}
                    </span>
                  </div>
                  {checklist.completedAt && (
                    <p className="text-sm text-white">
                      Completed: {new Date(checklist.completedAt).toLocaleString()}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(checklist.id)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500/20 text-white border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all"
                >
                  Delete
                </button>
              </div>
              <div className="space-y-2">
                {checklist.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2 bg-black/20 rounded-lg"
                  >
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleItem(checklist.id, item.id)}
                      className="w-4 h-4"
                    />
                    <span className={`flex-1 ${item.completed ? 'line-through text-white' : 'text-white'}`}>
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default QualityAssurance;
