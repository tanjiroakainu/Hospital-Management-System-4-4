import React, { useState, useEffect } from 'react';
import { EmailTemplate } from '../../types';
import { getEmailTemplates, saveEmailTemplate, deleteEmailTemplate } from '../../utils/emailTemplateStorage';
import { saveActivityLog } from '../../utils/activityLogStorage';
import { useAuth } from '../../context/AuthContext';

const EmailTemplates: React.FC = () => {
  const { currentUser } = useAuth();
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    body: '',
    type: 'general' as EmailTemplate['type'],
    isActive: true,
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = () => {
    setTemplates(getEmailTemplates());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const template: EmailTemplate = {
      id: Date.now().toString(),
      name: formData.name,
      subject: formData.subject,
      body: formData.body,
      type: formData.type,
      isActive: formData.isActive,
      createdAt: new Date().toISOString(),
    };

    saveEmailTemplate(template);
    
    saveActivityLog({
      id: Date.now().toString(),
      userId: currentUser.id,
      userRole: currentUser.role,
      action: 'Email Template Created',
      details: `Created template: ${template.name}`,
      timestamp: new Date().toISOString(),
    });

    setSuccess('Template created successfully!');
    setShowAddForm(false);
    setFormData({ name: '', subject: '', body: '', type: 'custom', isActive: true });
    loadTemplates();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete template "${name}"?`)) {
      deleteEmailTemplate(id);
      loadTemplates();
    }
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Email Templates</h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Template'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h4 className="text-white mb-4 text-xl font-bold">New Email Template</h4>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-semibold text-white">Template Name *</label>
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
                <label className="block mb-2 text-sm font-semibold text-white">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                  required
                >
                  <option value="appointment">Appointment</option>
                  <option value="reminder">Reminder</option>
                  <option value="notification">Notification</option>
                  <option value="general">General</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Body *</label>
              <textarea
                name="body"
                value={formData.body}
                onChange={handleChange}
                rows={8}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all"
                required
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
              />
              <label className="ml-2 text-sm font-semibold text-white">Active</label>
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all"
            >
              Create Template
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map(template => (
          <div key={template.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-white text-lg font-bold">{template.name}</h4>
                <span className="px-2 py-1 bg-red-500/20 text-white border border-red-500/30 rounded-full text-xs font-semibold capitalize">
                  {template.type}
                </span>
              </div>
              <button
                onClick={() => handleDelete(template.id, template.name)}
                className="text-white0 hover:text-red-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <div className="mb-2">
              <span className="font-semibold text-white">Subject: </span>
              <span className="text-white">{template.subject}</span>
            </div>
            <p className="text-white text-sm line-clamp-3">{template.body}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className={`px-2 py-1 rounded text-xs ${template.isActive ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-black/20 backdrop-blur-sm text-white'}`}>
                {template.isActive ? 'Active' : 'Inactive'}
              </span>
              <span className="text-xs text-white">
                Created: {new Date(template.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
        {templates.length === 0 && (
          <div className="col-span-full text-center py-12 text-white">
            <p>No email templates found. Create your first template!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailTemplates;
