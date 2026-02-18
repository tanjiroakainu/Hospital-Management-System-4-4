import React, { useState, useEffect } from 'react';
import { Department, Doctor } from '../../types';
import { getDepartments, saveDepartment, deleteDepartment } from '../../utils/departmentStorage';
import { getUsersByRole } from '../../utils/storage';
import { saveActivityLog } from '../../utils/activityLogStorage';
import { useAuth } from '../../context/AuthContext';

const DepartmentManagement: React.FC = () => {
  const { currentUser } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    headDoctorId: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = () => {
    setDepartments(getDepartments());
  };

  const doctors = getUsersByRole('doctor') as Doctor[];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim()) {
      setError('Department name is required');
      return;
    }

    const department: Department = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      headDoctorId: formData.headDoctorId || undefined,
      createdAt: new Date().toISOString(),
    };

    saveDepartment(department);
    
    if (currentUser) {
      saveActivityLog({
        id: Date.now().toString(),
        userId: currentUser.id,
        userRole: currentUser.role,
        action: 'Department Created',
        details: `Created department: ${department.name}`,
        timestamp: new Date().toISOString(),
      });
    }

    setSuccess('Department created successfully!');
    setShowAddForm(false);
    setFormData({ name: '', description: '', headDoctorId: '' });
    loadDepartments();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete department "${name}"?`)) {
      deleteDepartment(id);
      
      if (currentUser) {
        saveActivityLog({
          id: Date.now().toString(),
          userId: currentUser.id,
          userRole: currentUser.role,
          action: 'Department Deleted',
          details: `Deleted department: ${name}`,
          timestamp: new Date().toISOString(),
        });
      }
      
      loadDepartments();
    }
  };

  const getDoctorName = (doctorId?: string): string => {
    if (!doctorId) return 'Not assigned';
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? `Dr. ${doctor.name}` : 'Unknown';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Department Management</h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Department'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-lg mb-6 animate-shake">
          {error}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h4 className="text-white mb-4 text-xl font-bold">New Department</h4>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Department Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Head Doctor</label>
              <select
                name="headDoctorId"
                value={formData.headDoctorId}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
              >
                <option value="">Select a doctor...</option>
                {doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    Dr. {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all"
            >
              Create Department
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map(dept => (
          <div key={dept.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-white text-lg font-bold">{dept.name}</h4>
              <button
                onClick={() => handleDelete(dept.id, dept.name)}
                className="text-white0 hover:text-red-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            {dept.description && (
              <p className="text-white text-sm mb-3">{dept.description}</p>
            )}
            <div className="text-sm text-white">
              <span className="font-semibold">Head:</span> {getDoctorName(dept.headDoctorId)}
            </div>
          </div>
        ))}
        {departments.length === 0 && (
          <div className="col-span-full text-center py-12 text-white">
            <p>No departments found. Create your first department!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentManagement;
