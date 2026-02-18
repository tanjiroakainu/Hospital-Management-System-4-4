import { MedicalImage } from '../types';

const STORAGE_KEY = 'medicalImages';

export const saveMedicalImage = (image: MedicalImage): void => {
  const images = getMedicalImages();
  const existingIndex = images.findIndex(i => i.id === image.id);
  
  if (existingIndex >= 0) {
    images[existingIndex] = image;
  } else {
    images.push(image);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
};

export const getMedicalImages = (): MedicalImage[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getMedicalImagesByPatientId = (patientId: string): MedicalImage[] => {
  return getMedicalImages().filter(i => i.patientId === patientId);
};

export const getMedicalImagesByDoctorId = (doctorId: string): MedicalImage[] => {
  return getMedicalImages().filter(i => i.doctorId === doctorId);
};

export const deleteMedicalImage = (id: string): void => {
  const images = getMedicalImages();
  const filtered = images.filter(i => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
