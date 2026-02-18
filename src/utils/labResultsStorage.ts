import { LabResult } from '../types';

export const saveLabResult = (result: LabResult): void => {
  const results = getLabResults();
  const existingIndex = results.findIndex(r => r.id === result.id);
  
  if (existingIndex >= 0) {
    results[existingIndex] = result;
  } else {
    results.push(result);
  }
  
  localStorage.setItem('labResults', JSON.stringify(results));
};

export const getLabResults = (): LabResult[] => {
  return JSON.parse(localStorage.getItem('labResults') || '[]');
};

export const getLabResultsByPatientId = (patientId: string): LabResult[] => {
  const results = getLabResults();
  return results.filter(r => r.patientId === patientId);
};

export const getLabResultsByDoctorId = (doctorId: string): LabResult[] => {
  const results = getLabResults();
  return results.filter(r => r.doctorId === doctorId);
};

export const deleteLabResult = (id: string): void => {
  const results = getLabResults();
  const filtered = results.filter(r => r.id !== id);
  localStorage.setItem('labResults', JSON.stringify(filtered));
};
