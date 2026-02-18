import { MedicalRecord } from '../types';

export const saveMedicalRecord = (record: MedicalRecord): void => {
  const records = getMedicalRecords();
  const existingIndex = records.findIndex(r => r.id === record.id);
  
  if (existingIndex >= 0) {
    records[existingIndex] = record;
  } else {
    records.push(record);
  }
  
  localStorage.setItem('medicalRecords', JSON.stringify(records));
};

export const getMedicalRecords = (): MedicalRecord[] => {
  return JSON.parse(localStorage.getItem('medicalRecords') || '[]');
};

export const getMedicalRecordById = (id: string): MedicalRecord | undefined => {
  const records = getMedicalRecords();
  return records.find(r => r.id === id);
};

export const getMedicalRecordsByPatientId = (patientId: string): MedicalRecord[] => {
  const records = getMedicalRecords();
  return records.filter(r => r.patientId === patientId);
};

export const getMedicalRecordsByDoctorId = (doctorId: string): MedicalRecord[] => {
  const records = getMedicalRecords();
  return records.filter(r => r.doctorId === doctorId);
};

export const deleteMedicalRecord = (id: string): void => {
  const records = getMedicalRecords();
  const filtered = records.filter(r => r.id !== id);
  localStorage.setItem('medicalRecords', JSON.stringify(filtered));
};
