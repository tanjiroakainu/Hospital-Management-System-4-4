import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Patient } from '../../types';
import { getUserById, saveUser } from '../../utils/storage';

const PatientProfile: React.FC = () => {
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: '',
    medicalHistory: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      const patientData = getUserById(currentUser.id) as Patient;
      if (patientData) {
        setPatient(patientData);
        setFormData({
          name: patientData.name,
          email: patientData.email,
          dateOfBirth: patientData.dateOfBirth,
          phoneNumber: patientData.phoneNumber,
          address: patientData.address,
          medicalHistory: patientData.medicalHistory || '',
        });
      }
    }
  }, [currentUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;

    const updatedPatient: Patient = {
      ...patient,
      ...formData,
    };

    saveUser(updatedPatient);
    setPatient(updatedPatient);
    setIsEditing(false);
    setSuccess('Profile updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  if (!patient) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-7xl w-full mx-auto my-8 p-8 glass-diamond rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold m-0">My Profile</h2>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer hover:bg-blue-600 transition-colors">
            Edit Profile
          </button>
        )}
      </div>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}

      {isEditing ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Phone Number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Address *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-white font-medium">Medical History</label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              rows={4}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer hover:bg-green-600 transition-colors">
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setFormData({
                  name: patient.name,
                  email: patient.email,
                  dateOfBirth: patient.dateOfBirth,
                  phoneNumber: patient.phoneNumber,
                  address: patient.address,
                  medicalHistory: patient.medicalHistory || '',
                });
              }}
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white border-none rounded cursor-pointer hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[150px_1fr] gap-4 py-3 border-b border-red-500/30">
            <span className="font-semibold text-white">Name:</span>
            <span className="text-white">{patient.name}</span>
          </div>
          <div className="grid grid-cols-[150px_1fr] gap-4 py-3 border-b border-red-500/30">
            <span className="font-semibold text-white">Email:</span>
            <span className="text-white">{patient.email}</span>
          </div>
          <div className="grid grid-cols-[150px_1fr] gap-4 py-3 border-b border-red-500/30">
            <span className="font-semibold text-white">Date of Birth:</span>
            <span className="text-white">
              {new Date(patient.dateOfBirth).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="grid grid-cols-[150px_1fr] gap-4 py-3 border-b border-red-500/30">
            <span className="font-semibold text-white">Phone Number:</span>
            <span className="text-white">{patient.phoneNumber}</span>
          </div>
          <div className="grid grid-cols-[150px_1fr] gap-4 py-3 border-b border-red-500/30">
            <span className="font-semibold text-white">Address:</span>
            <span className="text-white">{patient.address}</span>
          </div>
          {patient.medicalHistory && (
            <div className="grid grid-cols-[150px_1fr] gap-4 py-3">
              <span className="font-semibold text-white">Medical History:</span>
              <span className="text-white">{patient.medicalHistory}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PatientProfile;
