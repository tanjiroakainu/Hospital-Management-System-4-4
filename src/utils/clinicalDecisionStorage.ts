import { ClinicalDecision } from '../types';

const STORAGE_KEY = 'clinicalDecisions';

export const saveClinicalDecision = (decision: ClinicalDecision): void => {
  const decisions = getClinicalDecisions();
  decisions.push(decision);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
};

export const getClinicalDecisions = (): ClinicalDecision[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getClinicalDecisionsByDoctorId = (doctorId: string): ClinicalDecision[] => {
  return getClinicalDecisions().filter(d => d.doctorId === doctorId);
};

export const getClinicalDecisionsByPatientId = (patientId: string): ClinicalDecision[] => {
  return getClinicalDecisions().filter(d => d.patientId === patientId);
};
