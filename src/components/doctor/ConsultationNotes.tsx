import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ConsultationNote, Patient } from '../../types';
import { getConsultationNotesByDoctorId, saveConsultationNote } from '../../utils/consultationNotesStorage';
import { getAppointmentsByDoctorId } from '../../utils/appointmentStorage';
import { getUserById } from '../../utils/storage';

const ConsultationNotes: React.FC = () => {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState<ConsultationNote[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState('');
  const [formData, setFormData] = useState({
    chiefComplaint: '',
    history: '',
    examination: '',
    assessment: '',
    plan: '',
    followUpDate: '',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadNotes();
    }
  }, [currentUser]);

  const loadNotes = () => {
    if (currentUser) {
      const doctorNotes = getConsultationNotesByDoctorId(currentUser.id);
      setNotes(doctorNotes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  const appointments = currentUser ? getAppointmentsByDoctorId(currentUser.id).filter(apt => apt.status === 'completed') : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedAppointmentId) return;

    const appointment = appointments.find(apt => apt.id === selectedAppointmentId);
    if (!appointment) return;

    const note: ConsultationNote = {
      id: Date.now().toString(),
      appointmentId: selectedAppointmentId,
      patientId: appointment.patientId,
      doctorId: currentUser.id,
      date: new Date().toISOString(),
      chiefComplaint: formData.chiefComplaint,
      history: formData.history,
      examination: formData.examination,
      assessment: formData.assessment,
      plan: formData.plan,
      followUpDate: formData.followUpDate || undefined,
    };

    saveConsultationNote(note);
    setSuccess('Consultation note created successfully!');
    setShowAddForm(false);
    setFormData({ chiefComplaint: '', history: '', examination: '', assessment: '', plan: '', followUpDate: '' });
    setSelectedAppointmentId('');
    loadNotes();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">Consultation Notes</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          {showAddForm ? 'Cancel' : 'Add Consultation Note'}
        </button>
      </div>

      {success && (
        <div className="p-4 bg-black/30 backdrop-blur-sm border-l-4 border-green-500 text-green-800 rounded-lg mb-6 animate-fadeIn">
          {success}
        </div>
      )}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-xl shadow-lg mb-8 border border-red-500/20">
          <h3 className="text-white mb-4 text-xl font-bold">New Consultation Note</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Select Appointment *</label>
              <select
                value={selectedAppointmentId}
                onChange={(e) => setSelectedAppointmentId(e.target.value)}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              >
                <option value="">Choose an appointment...</option>
                {appointments.map(apt => {
                  const patient = getUserById(apt.patientId) as Patient;
                  return patient ? (
                    <option key={apt.id} value={apt.id}>
                      {patient.name} - {new Date(apt.appointmentDate).toLocaleDateString()}
                    </option>
                  ) : null;
                })}
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Chief Complaint *</label>
              <input
                type="text"
                name="chiefComplaint"
                value={formData.chiefComplaint}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">History *</label>
              <textarea
                name="history"
                value={formData.history}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Examination *</label>
              <textarea
                name="examination"
                value={formData.examination}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Assessment *</label>
              <textarea
                name="assessment"
                value={formData.assessment}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Plan *</label>
              <textarea
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-white">Follow-up Date</label>
              <input
                type="date"
                name="followUpDate"
                value={formData.followUpDate}
                onChange={handleChange}
                className="w-full p-3 border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
            >
              Save Consultation Note
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {notes.map(note => (
          <div key={note.id} className="glass-diamond p-6 rounded-xl shadow-lg border border-red-500/20">
            <div className="mb-4">
              <h4 className="text-white text-lg font-bold">{getPatientName(note.patientId)}</h4>
              <p className="text-white text-sm">
                {new Date(note.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <span className="font-semibold text-white">Chief Complaint: </span>
                <span className="text-white">{note.chiefComplaint}</span>
              </div>
              <div>
                <span className="font-semibold text-white">History: </span>
                <span className="text-white">{note.history}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Examination: </span>
                <span className="text-white">{note.examination}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Assessment: </span>
                <span className="text-white">{note.assessment}</span>
              </div>
              <div>
                <span className="font-semibold text-white">Plan: </span>
                <span className="text-white">{note.plan}</span>
              </div>
              {note.followUpDate && (
                <div>
                  <span className="font-semibold text-white">Follow-up Date: </span>
                  <span className="text-white">{new Date(note.followUpDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {notes.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No consultation notes found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultationNotes;
