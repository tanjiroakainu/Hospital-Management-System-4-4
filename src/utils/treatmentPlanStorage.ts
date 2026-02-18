import { TreatmentPlan } from '../types';

const STORAGE_KEY = 'treatmentPlans';

export const saveTreatmentPlan = (plan: TreatmentPlan): void => {
  const plans = getTreatmentPlans();
  plans.push(plan);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
};

export const getTreatmentPlans = (): TreatmentPlan[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getTreatmentPlansByPatientId = (patientId: string): TreatmentPlan[] => {
  return getTreatmentPlans().filter(p => p.patientId === patientId);
};

export const getTreatmentPlansByDoctorId = (doctorId: string): TreatmentPlan[] => {
  return getTreatmentPlans().filter(p => p.doctorId === doctorId);
};

export const updateTreatmentPlan = (id: string, updates: Partial<TreatmentPlan>): void => {
  const plans = getTreatmentPlans();
  const index = plans.findIndex(p => p.id === id);
  if (index !== -1) {
    plans[index] = { ...plans[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  }
};

export const deleteTreatmentPlan = (id: string): void => {
  const plans = getTreatmentPlans().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
};
