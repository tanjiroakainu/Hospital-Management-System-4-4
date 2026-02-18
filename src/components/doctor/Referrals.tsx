import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Referral, Patient, Doctor } from '../../types';
import { getReferralsByDoctorId, saveReferral } from '../../utils/referralStorage';
import { getUsersByRole } from '../../utils/storage';
import { getUserById } from '../../utils/storage';

const Referrals: React.FC = () => {
  const { currentUser } = useAuth();
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    referredToDoctorId: '',
    referredToSpecialty: '',
    reason: '',
    priority: 'routine' as Referral['priority'],
    notes: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadReferrals();
    }
  }, [currentUser]);

  const loadReferrals = () => {
    if (currentUser) {
      const doctorReferrals = getReferralsByDoctorId(currentUser.id);
      setReferrals(doctorReferrals.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const patients = getUsersByRole('patient') as Patient[];
  const doctors = getUsersByRole('doctor') as Doctor[];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !formData.patientId) return;

    const referral: Referral = {
      id: Date.now().toString(),
      patientId: formData.patientId,
      doctorId: currentUser.id,
      referredToDoctorId: formData.referredToDoctorId || undefined,
      referredToDepartment: formData.referredToSpecialty || undefined,
      reason: formData.reason,
      priority: formData.priority,
      status: 'pending',
      createdAt: new Date().toISOString(),
      notes: formData.notes || undefined,
    };

    saveReferral(referral);
    setSuccess('Referral created successfully!');
    setShowAddForm(false);
    setFormData({
      patientId: '',
      referredToDoctorId: '',
      referredToSpecialty: '',
      reason: '',
      priority: 'routine',
      notes: '',
    });
    loadReferrals();
    setTimeout(() => setSuccess(''), 3000);
  };


  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  const getDoctorName = (doctorId?: string): string => {
    if (!doctorId) return 'Not specified';
    const doctor = getUserById(doctorId) as Doctor;
    return doctor ? `Dr. ${doctor.name}` : 'Unknown Doctor';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency': return 'bg-red-500/20 text-white border border-red-500/30';
      case 'urgent': return 'bg-orange-500/20 text-orange-300 border border-orange-500/30';
      case 'routine': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      default: return 'bg-black/20 backdrop-blur-sm text-white';
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Referrals</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Create Referral'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Referral</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Patient *</label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              >
                <option value="">Choose a patient...</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Refer to Doctor</label>
                <select
                  name="referredToDoctorId"
                  value={formData.referredToDoctorId}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  <option value="">Select doctor...</option>
                  {doctors.filter(d => d.id !== currentUser?.id).map(doctor => (
                    <option key={doctor.id} value={doctor.id}>
                      Dr. {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Or Refer to Specialty</label>
                <input
                  type="text"
                  name="referredToSpecialty"
                  value={formData.referredToSpecialty}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  placeholder="e.g., Cardiology"
                />
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Reason for Referral *</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Priority *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              >
                <option value="routine">Routine</option>
                <option value="urgent">Urgent</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
            >
              Create Referral
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {referrals.map(referral => (
          <div key={referral.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{getPatientName(referral.patientId)}</h4>
                <p className="text-white text-sm">
                  {new Date(referral.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(referral.priority)}`}>
                  {referral.priority}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  referral.status === 'completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                  referral.status === 'accepted' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  referral.status === 'pending' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                  'bg-red-500/20 text-white border border-red-500/30'
                }`}>
                  {referral.status}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div>
                <span className="font-semibold text-white">Reason: </span>
                <span className="text-white">{referral.reason}</span>
              </div>
              {referral.referredToDoctorId && (
                <div>
                  <span className="font-semibold text-white">Referred to: </span>
                  <span className="text-white">{getDoctorName(referral.referredToDoctorId)}</span>
                </div>
              )}
              {referral.referredToDepartment && (
                <div>
                  <span className="font-semibold text-white">Department: </span>
                  <span className="text-white">{referral.referredToDepartment}</span>
                </div>
              )}
              {referral.notes && (
                <div>
                  <span className="font-semibold text-white">Notes: </span>
                  <span className="text-white">{referral.notes}</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {referrals.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No referrals found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Referrals;
