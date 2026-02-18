import { PatientSymptom } from '../types';

const STORAGE_KEY = 'patientSymptoms';

export const saveSymptom = (symptom: PatientSymptom): void => {
  const symptoms = getSymptoms();
  const existingIndex = symptoms.findIndex(s => s.id === symptom.id);
  
  if (existingIndex >= 0) {
    symptoms[existingIndex] = symptom;
  } else {
    symptoms.push(symptom);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(symptoms));
};

export const getSymptoms = (): PatientSymptom[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getSymptomsByPatientId = (patientId: string): PatientSymptom[] => {
  return getSymptoms().filter(s => s.patientId === patientId);
};

export const deleteSymptom = (id: string): void => {
  const symptoms = getSymptoms();
  const filtered = symptoms.filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
