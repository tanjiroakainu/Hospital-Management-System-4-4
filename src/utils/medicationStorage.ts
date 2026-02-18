import { MedicationAdministration } from '../types';

export const saveMedicationAdministration = (medication: MedicationAdministration): void => {
  const medications = getMedicationAdministrations();
  const existingIndex = medications.findIndex(m => m.id === medication.id);
  
  if (existingIndex >= 0) {
    medications[existingIndex] = medication;
  } else {
    medications.push(medication);
  }
  
  localStorage.setItem('medicationAdministrations', JSON.stringify(medications));
};

export const getMedicationAdministrations = (): MedicationAdministration[] => {
  return JSON.parse(localStorage.getItem('medicationAdministrations') || '[]');
};

export const getMedicationAdministrationsByNurseId = (nurseId: string): MedicationAdministration[] => {
  const medications = getMedicationAdministrations();
  return medications.filter(m => m.nurseId === nurseId);
};

export const getMedicationAdministrationsByPatientId = (patientId: string): MedicationAdministration[] => {
  const medications = getMedicationAdministrations();
  return medications.filter(m => m.patientId === patientId);
};

export const updateMedicationStatus = (id: string, administeredAt?: string): void => {
  const medications = getMedicationAdministrations();
  const medication = medications.find(m => m.id === id);
  if (medication && administeredAt) {
    medication.administeredAt = administeredAt;
    saveMedicationAdministration(medication);
  }
};
