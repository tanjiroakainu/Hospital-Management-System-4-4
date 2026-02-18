import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { EmergencyContact } from '../../types';
import { getEmergencyContactsByPatientId, saveEmergencyContact, deleteEmergencyContact } from '../../utils/emergencyContactStorage';

const EmergencyContacts: React.FC = () => {
  const { currentUser } = useAuth();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: '',
    isPrimary: false,
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadContacts();
    }
  }, [currentUser]);

  const loadContacts = () => {
    if (currentUser) {
      setContacts(getEmergencyContactsByPatientId(currentUser.id));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    // If setting as primary, unset other primary contacts
    if (formData.isPrimary) {
      contacts.forEach(contact => {
        if (contact.isPrimary) {
          const updated = { ...contact, isPrimary: false };
          saveEmergencyContact(updated);
        }
      });
    }

    const contact: EmergencyContact = {
      id: Date.now().toString(),
      patientId: currentUser.id,
      name: formData.name,
      relationship: formData.relationship,
      phone: formData.phone,
      email: formData.email || undefined,
      isPrimary: formData.isPrimary,
    };

    saveEmergencyContact(contact);
    setSuccess('Emergency contact added successfully!');
    setShowAddForm(false);
    setFormData({
      name: '',
      relationship: '',
      phone: '',
      email: '',
      isPrimary: false,
    });
    loadContacts();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this emergency contact?')) {
      deleteEmergencyContact(id);
      loadContacts();
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Emergency Contacts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Contact'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Relationship *</label>
              <input
                type="text"
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                placeholder="e.g., Spouse, Parent, Friend"
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              name="isPrimary"
              checked={formData.isPrimary}
              onChange={handleChange}
              className="w-5 h-5 text-red-600 rounded focus:ring-green-500"
            />
            <label className="ml-2 text-sm font-semibold text-white">Set as Primary Contact</label>
          </div>
          <button
            type="submit"
            className="mt-4 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all"
          >
            Add Contact
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contacts.map(contact => (
          <div key={contact.id} className={`glass-diamond p-6 rounded-xl shadow-lg border-2 ${contact.isPrimary ? 'border-green-400' : 'border-gray-100'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{contact.name}</h4>
                <p className="text-white text-sm">{contact.relationship}</p>
              </div>
              {contact.isPrimary && (
                <span className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-xs font-semibold">
                  Primary
                </span>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-white">{contact.phone}</span>
              </div>
              {contact.email && (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-white">{contact.email}</span>
                </div>
              )}
            </div>
            <button
              onClick={() => handleDelete(contact.id)}
              className="mt-4 text-white0 hover:text-red-700 transition-colors text-sm"
            >
              Delete Contact
            </button>
          </div>
        ))}
        {contacts.length === 0 && (
          <div className="col-span-full text-center py-12 text-white">
            <p>No emergency contacts found. Add your emergency contacts!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyContacts;
