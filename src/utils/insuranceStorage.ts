import { InsuranceInfo } from '../types';

const STORAGE_KEY = 'insuranceInfo';

export const saveInsuranceInfo = (info: InsuranceInfo): void => {
  const infos = getInsuranceInfos();
  const index = infos.findIndex(i => i.id === info.id);
  if (index !== -1) {
    infos[index] = info;
  } else {
    infos.push(info);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(infos));
};

export const getInsuranceInfos = (): InsuranceInfo[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getInsuranceInfoByPatientId = (patientId: string): InsuranceInfo | undefined => {
  return getInsuranceInfos().find(i => i.patientId === patientId && i.isActive);
};

export const getAllInsuranceInfoByPatientId = (patientId: string): InsuranceInfo[] => {
  return getInsuranceInfos().filter(i => i.patientId === patientId);
};

export const updateInsuranceInfo = (id: string, updates: Partial<InsuranceInfo>): void => {
  const infos = getInsuranceInfos();
  const index = infos.findIndex(i => i.id === id);
  if (index !== -1) {
    infos[index] = { ...infos[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(infos));
  }
};

export const deleteInsuranceInfo = (id: string): void => {
  const infos = getInsuranceInfos().filter(i => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(infos));
};
