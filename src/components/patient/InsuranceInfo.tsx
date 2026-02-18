import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { InsuranceInfo } from '../../types';
import { getInsuranceInfoByPatientId, getAllInsuranceInfoByPatientId, saveInsuranceInfo, updateInsuranceInfo, deleteInsuranceInfo } from '../../utils/insuranceStorage';

const InsuranceInfoComponent: React.FC = () => {
  const { currentUser } = useAuth();
  const [insuranceInfo, setInsuranceInfo] = useState<InsuranceInfo | null>(null);
  const [allInsurance, setAllInsurance] = useState<InsuranceInfo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    providerName: '',
    policyNumber: '',
    groupNumber: '',
    effectiveDate: '',
    expirationDate: '',
    coverageType: 'primary' as InsuranceInfo['coverageType'],
    copay: '',
    deductible: '',
    notes: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadInsurance();
    }
  }, [currentUser]);

  const loadInsurance = () => {
    if (currentUser) {
      const active = getInsuranceInfoByPatientId(currentUser.id);
      const all = getAllInsuranceInfoByPatientId(currentUser.id);
      setInsuranceInfo(active || null);
      setAllInsurance(all);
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

    if (!formData.providerName || !formData.policyNumber || !formData.effectiveDate || !formData.expirationDate) {
      setError('Please fill in all required fields');
      return;
    }

    // Deactivate existing active insurance
    if (insuranceInfo) {
      updateInsuranceInfo(insuranceInfo.id, { isActive: false });
    }

    const info: InsuranceInfo = {
      id: Date.now().toString(),
      patientId: currentUser?.id || '',
      providerName: formData.providerName,
      policyNumber: formData.policyNumber,
      groupNumber: formData.groupNumber || undefined,
      effectiveDate: formData.effectiveDate,
      expirationDate: formData.expirationDate,
      coverageType: formData.coverageType,
      copay: formData.copay ? parseFloat(formData.copay) : undefined,
      deductible: formData.deductible ? parseFloat(formData.deductible) : undefined,
      isActive: true,
      notes: formData.notes || undefined,
    };

    saveInsuranceInfo(info);
    loadInsurance();
    setShowForm(false);
    setFormData({
      providerName: '',
      policyNumber: '',
      groupNumber: '',
      effectiveDate: '',
      expirationDate: '',
      coverageType: 'primary',
      copay: '',
      deductible: '',
      notes: '',
    });
    setSuccess('Insurance information saved successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this insurance information?')) {
      deleteInsuranceInfo(id);
      loadInsurance();
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Insurance Information</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation"
        >
          {showForm ? 'Cancel' : 'Add Insurance'}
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
          <h3 className="text-white mb-3 sm:mb-4 text-lg sm:text-xl font-bold">Add Insurance Information</h3>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Provider Name *</label>
                <input name="providerName" value={formData.providerName} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Policy Number *</label>
                <input name="policyNumber" value={formData.policyNumber} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Group Number</label>
                <input name="groupNumber" value={formData.groupNumber} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Coverage Type</label>
                <select name="coverageType" value={formData.coverageType} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500">
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                  <option value="tertiary">Tertiary</option>
                </select>
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Effective Date *</label>
                <input type="date" name="effectiveDate" value={formData.effectiveDate} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Expiration Date *</label>
                <input type="date" name="expirationDate" value={formData.expirationDate} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" required />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Copay ($)</label>
                <input type="number" step="0.01" name="copay" value={formData.copay} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Deductible ($)</label>
                <input type="number" step="0.01" name="deductible" value={formData.deductible} onChange={handleChange} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
              </div>
            </div>
            <div>
              <label className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Notes</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500" />
            </div>
            <button type="submit" className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg text-sm sm:text-base font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-md hover:shadow-lg touch-manipulation">
              Save Insurance
            </button>
          </form>
        </div>
      )}

      {insuranceInfo ? (
        <div className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
            <div className="flex-1">
              <h4 className="text-white text-base sm:text-lg font-bold mb-2">{insuranceInfo.providerName}</h4>
              <div className="space-y-1 sm:space-y-2 text-sm sm:text-base text-white">
                <p><strong>Policy Number:</strong> {insuranceInfo.policyNumber}</p>
                {insuranceInfo.groupNumber && <p><strong>Group Number:</strong> {insuranceInfo.groupNumber}</p>}
                <p><strong>Coverage Type:</strong> {insuranceInfo.coverageType}</p>
                <p><strong>Effective:</strong> {new Date(insuranceInfo.effectiveDate).toLocaleDateString()} - {new Date(insuranceInfo.expirationDate).toLocaleDateString()}</p>
                {insuranceInfo.copay && <p><strong>Copay:</strong> ${insuranceInfo.copay}</p>}
                {insuranceInfo.deductible && <p><strong>Deductible:</strong> ${insuranceInfo.deductible}</p>}
                {insuranceInfo.notes && <p><strong>Notes:</strong> {insuranceInfo.notes}</p>}
              </div>
            </div>
            <span className="px-2 sm:px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-xs sm:text-sm font-semibold">Active</span>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 sm:py-12 text-white mb-4 sm:mb-6">
          <p>No active insurance information. Add your insurance above.</p>
        </div>
      )}

      {allInsurance.length > 1 && (
        <div className="space-y-3 sm:space-y-4">
          <h3 className="text-white text-lg sm:text-xl font-bold">Insurance History</h3>
          {allInsurance.filter(i => !i.isActive).map(info => (
            <div key={info.id} className="glass-diamond p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-lg border border-red-500/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-4">
                <div>
                  <h4 className="text-white text-base sm:text-lg font-bold">{info.providerName}</h4>
                  <p className="text-sm text-white">Policy: {info.policyNumber}</p>
                  <p className="text-xs text-white">Expired: {new Date(info.expirationDate).toLocaleDateString()}</p>
                </div>
                <button onClick={() => handleDelete(info.id)} className="px-3 sm:px-3 sm:px-4 py-2 sm:py-2.5 touch-target bg-red-500 text-white rounded-lg text-xs sm:text-sm hover:bg-red-600 transition-all touch-manipulation">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InsuranceInfoComponent;
