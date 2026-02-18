import { CarePlan } from '../types';

const STORAGE_KEY = 'carePlans';

export const saveCarePlan = (plan: CarePlan): void => {
  const plans = getCarePlans();
  plans.push(plan);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
};

export const getCarePlans = (): CarePlan[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getCarePlansByPatientId = (patientId: string): CarePlan[] => {
  return getCarePlans().filter(p => p.patientId === patientId);
};

export const getCarePlansByNurseId = (nurseId: string): CarePlan[] => {
  return getCarePlans().filter(p => p.nurseId === nurseId);
};

export const updateCarePlan = (id: string, updates: Partial<CarePlan>): void => {
  const plans = getCarePlans();
  const index = plans.findIndex(p => p.id === id);
  if (index !== -1) {
    plans[index] = { ...plans[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  }
};

export const deleteCarePlan = (id: string): void => {
  const plans = getCarePlans().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
};
