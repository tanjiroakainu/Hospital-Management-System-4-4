import { VitalSigns } from '../types';

export const saveVitalSigns = (vitals: VitalSigns): void => {
  const allVitals = getVitalSigns();
  const existingIndex = allVitals.findIndex(v => v.id === vitals.id);
  
  if (existingIndex >= 0) {
    allVitals[existingIndex] = vitals;
  } else {
    allVitals.push(vitals);
  }
  
  localStorage.setItem('vitalSigns', JSON.stringify(allVitals));
};

export const getVitalSigns = (): VitalSigns[] => {
  return JSON.parse(localStorage.getItem('vitalSigns') || '[]');
};

export const getVitalSignsByPatientId = (patientId: string): VitalSigns[] => {
  const allVitals = getVitalSigns();
  return allVitals.filter(v => v.patientId === patientId);
};

export const getVitalSignsById = (id: string): VitalSigns | undefined => {
  const allVitals = getVitalSigns();
  return allVitals.find(v => v.id === id);
};

export const getVitalSignsByNurseId = (nurseId: string): VitalSigns[] => {
  const allVitals = getVitalSigns();
  return allVitals.filter(v => v.nurseId === nurseId);
};
