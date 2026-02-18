import { MedicationAdminRecord } from '../types';

const STORAGE_KEY = 'medicationAdminRecords';

export const saveMedicationAdminRecord = (record: MedicationAdminRecord): void => {
  const records = getMedicationAdminRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const getMedicationAdminRecords = (): MedicationAdminRecord[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getMedicationAdminRecordsByNurseId = (nurseId: string): MedicationAdminRecord[] => {
  return getMedicationAdminRecords().filter(r => r.nurseId === nurseId);
};

export const getMedicationAdminRecordsByPatientId = (patientId: string): MedicationAdminRecord[] => {
  return getMedicationAdminRecords().filter(r => r.patientId === patientId);
};

export const deleteMedicationAdminRecord = (id: string): void => {
  const records = getMedicationAdminRecords();
  const filtered = records.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
