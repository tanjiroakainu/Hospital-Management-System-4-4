import React, { useState, useEffect } from 'react';
import { BillingRecord } from '../../types';
import { getBillingRecords, saveBillingRecord, updateBillingRecord, deleteBillingRecord } from '../../utils/billingStorage';
import { getUsers } from '../../utils/storage';

const BillingManagement: React.FC = () => {
  const [records, setRecords] = useState<BillingRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all');
  const [formData, setFormData] = useState({
    patientId: '',
    serviceType: '',
    description: '',
    amount: '',
    tax: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadRecords();
  }, [filter]);

  const loadRecords = () => {
    let allRecords = getBillingRecords();
    if (filter !== 'all') {
      allRecords = allRecords.filter(r => r.status === filter);
    }
    setRecords(allRecords.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const amount = parseFloat(formData.amount);
    const tax = parseFloat(formData.tax) || 0;
    const total = amount + tax;

    if (!formData.patientId || !formData.serviceType || !formData.description || !formData.amount) {
      setError('Please fill in all required fields');
      return;
    }

    const record: BillingRecord = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      serviceDescription: formData.description || formData.serviceType,
      amount: total,
      date: new Date().toISOString(),
      status: 'pending',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    saveBillingRecord(record);
    loadRecords();
    setShowForm(false);
    setFormData({ patientId: '', serviceType: '', description: '', amount: '', tax: '' });
    setSuccess('Billing record created successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleStatusUpdate = (id: string, status: BillingRecord['status']) => {
    updateBillingRecord(id, { status });
    loadRecords();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this billing record?')) {
      deleteBillingRecord(id);
      loadRecords();
    }
  };

  const getPatientName = (patientId: string) => {
    const users = getUsers();
    return users.find(u => u.id === patientId)?.name || 'Unknown';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'overdue': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  const patients = getUsers().filter(u => u.role === 'patient');

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Billing Management</h2>
        <div className="flex gap-2 sm:gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500"
          >
            <option value="all">All Records</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
          </select>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
          >
            {showForm ? 'Cancel' : 'New Record'}
          </button>
        </div>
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
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">New Billing Record</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Patient *</label>
                <select
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Service Type *</label>
                <input
                  type="text"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                  placeholder="e.g., Consultation, Lab Test"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Amount ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Tax ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
            >
              Create Record
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {records.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-white">
            <p>No billing records found.</p>
          </div>
        ) : (
          records.map(record => (
            <div key={record.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h4 className="text-white text-base sm:text-lg font-bold">{record.serviceDescription}</h4>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-white">
                    <span>Patient: {getPatientName(record.patientId)}</span>
                    <span>Due: {new Date(record.dueDate).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-2 text-sm sm:text-base">
                    <span className="font-semibold text-white">Amount: ${record.amount.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  {record.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleStatusUpdate(record.id, 'paid')}
                        className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                      >
                        Mark Paid
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(record.id, 'overdue')}
                        className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
                      >
                        Mark Overdue
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(record.id)}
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

export default BillingManagement;
