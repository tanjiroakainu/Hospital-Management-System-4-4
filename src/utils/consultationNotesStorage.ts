import { ConsultationNote } from '../types';

export const saveConsultationNote = (note: ConsultationNote): void => {
  const notes = getConsultationNotes();
  const existingIndex = notes.findIndex(n => n.id === note.id);
  
  if (existingIndex >= 0) {
    notes[existingIndex] = note;
  } else {
    notes.push(note);
  }
  
  localStorage.setItem('consultationNotes', JSON.stringify(notes));
};

export const getConsultationNotes = (): ConsultationNote[] => {
  return JSON.parse(localStorage.getItem('consultationNotes') || '[]');
};

export const getConsultationNoteById = (id: string): ConsultationNote | undefined => {
  const notes = getConsultationNotes();
  return notes.find(n => n.id === id);
};

export const getConsultationNotesByPatientId = (patientId: string): ConsultationNote[] => {
  const notes = getConsultationNotes();
  return notes.filter(n => n.patientId === patientId);
};

export const getConsultationNotesByDoctorId = (doctorId: string): ConsultationNote[] => {
  const notes = getConsultationNotes();
  return notes.filter(n => n.doctorId === doctorId);
};

export const getConsultationNoteByAppointmentId = (appointmentId: string): ConsultationNote | undefined => {
  const notes = getConsultationNotes();
  return notes.find(n => n.appointmentId === appointmentId);
};
