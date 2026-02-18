import { CareNote } from '../types';

export const saveCareNote = (note: CareNote): void => {
  const notes = getCareNotes();
  const existingIndex = notes.findIndex(n => n.id === note.id);
  
  if (existingIndex >= 0) {
    notes[existingIndex] = note;
  } else {
    notes.push(note);
  }
  
  localStorage.setItem('careNotes', JSON.stringify(notes));
};

export const getCareNotes = (): CareNote[] => {
  return JSON.parse(localStorage.getItem('careNotes') || '[]');
};

export const getCareNotesByPatientId = (patientId: string): CareNote[] => {
  const notes = getCareNotes();
  return notes.filter(n => n.patientId === patientId);
};

export const getCareNotesByNurseId = (nurseId: string): CareNote[] => {
  const notes = getCareNotes();
  return notes.filter(n => n.nurseId === nurseId);
};

export const deleteCareNote = (id: string): void => {
  const notes = getCareNotes();
  const filtered = notes.filter(n => n.id !== id);
  localStorage.setItem('careNotes', JSON.stringify(filtered));
};
