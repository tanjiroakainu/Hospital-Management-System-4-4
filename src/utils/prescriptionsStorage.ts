import { Prescription } from '../types';

export const savePrescription = (prescription: Prescription): void => {
  const prescriptions = getPrescriptions();
  const existingIndex = prescriptions.findIndex(p => p.id === prescription.id);
  
  if (existingIndex >= 0) {
    prescriptions[existingIndex] = prescription;
  } else {
    prescriptions.push(prescription);
  }
  
  localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
};

export const getPrescriptions = (): Prescription[] => {
  return JSON.parse(localStorage.getItem('prescriptions') || '[]');
};

export const getPrescriptionById = (id: string): Prescription | undefined => {
  const prescriptions = getPrescriptions();
  return prescriptions.find(p => p.id === id);
};

export const getPrescriptionsByPatientId = (patientId: string): Prescription[] => {
  const prescriptions = getPrescriptions();
  return prescriptions.filter(p => p.patientId === patientId);
};

export const getPrescriptionsByDoctorId = (doctorId: string): Prescription[] => {
  const prescriptions = getPrescriptions();
  return prescriptions.filter(p => p.doctorId === doctorId);
};

export const updatePrescriptionStatus = (id: string, status: Prescription['status']): void => {
  const prescriptions = getPrescriptions();
  const prescription = prescriptions.find(p => p.id === id);
  if (prescription) {
    prescription.status = status;
    savePrescription(prescription);
  }
};
