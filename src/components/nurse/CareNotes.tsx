import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { CareNote, Patient } from '../../types';
import { getCareNotesByNurseId, saveCareNote } from '../../utils/careNotesStorage';
import { getUserById, getUsersByRole } from '../../utils/storage';

const CareNotes: React.FC = () => {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState<CareNote[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [formData, setFormData] = useState({
    note: '',
    type: 'care' as 'check-in' | 'care' | 'observation',
  });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (currentUser) {
      loadNotes();
    }
  }, [currentUser]);

  const loadNotes = () => {
    if (currentUser) {
      const nurseNotes = getCareNotesByNurseId(currentUser.id);
      setNotes(nurseNotes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedPatientId) return;

    const careNote: CareNote = {
      id: Date.now().toString(),
      patientId: selectedPatientId,
      nurseId: currentUser.id,
      date: new Date().toISOString(),
      note: formData.note,
      type: formData.type,
    };

    saveCareNote(careNote);
    setSuccess('Care note added successfully!');
    setShowAddForm(false);
    setFormData({ note: '', type: 'care' });
    setSelectedPatientId('');
    loadNotes();
    setTimeout(() => setSuccess(''), 3000);
  };

  const getPatientName = (patientId: string): string => {
    const patient = getUserById(patientId) as Patient;
    return patient ? patient.name : 'Unknown Patient';
  };

  // Get all patients for dropdown
  const getAllPatients = (): Patient[] => {
    return getUsersByRole('patient') as Patient[];
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-white text-2xl font-bold">Care Notes</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors"
        >
          {showAddForm ? 'Cancel' : 'Add Care Note'}
        </button>
      </div>

      {success && <div className="p-4 bg-green-500/20 text-green-300 border border-green-500/30 rounded mb-4">{success}</div>}

      {showAddForm && (
        <form onSubmit={handleSubmit} className="glass-diamond p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-white mb-4 text-xl font-bold">New Care Note</h3>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Select Patient *</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Choose a patient...</option>
              {getAllPatients().map((patient: Patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Note Type *</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            >
              <option value="care">Care Note</option>
              <option value="observation">Observation</option>
              <option value="check-in">Check-In</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-white font-medium">Note *</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          <button type="submit" className="px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 touch-target bg-black/30 backdrop-blur-sm text-white rounded hover:bg-blue-600 transition-colors">
            Save Note
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4">
        {notes.map(note => (
          <div key={note.id} className="glass-diamond p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="text-white text-lg font-semibold">{getPatientName(note.patientId)}</h4>
                <p className="text-white text-sm">
                  {new Date(note.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm capitalize ${
                note.type === 'check-in' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                note.type === 'care' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                'bg-purple-500/20 text-purple-300 border border-purple-500/30'
              }`}>
                {note.type}
              </span>
            </div>
            <p className="text-white mt-2">{note.note}</p>
          </div>
        ))}
        {notes.length === 0 && (
          <div className="text-center py-12 text-white">
            <p>No care notes found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareNotes;
