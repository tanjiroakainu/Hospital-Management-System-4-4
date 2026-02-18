import { BillingRecord } from '../types';

const STORAGE_KEY = 'billingRecords';

export const saveBillingRecord = (record: BillingRecord): void => {
  const records = getBillingRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const getBillingRecords = (): BillingRecord[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getBillingRecordsByPatientId = (patientId: string): BillingRecord[] => {
  return getBillingRecords().filter(r => r.patientId === patientId);
};

export const updateBillingRecord = (id: string, updates: Partial<BillingRecord>): void => {
  const records = getBillingRecords();
  const index = records.findIndex(r => r.id === id);
  if (index !== -1) {
    records[index] = { ...records[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }
};

export const deleteBillingRecord = (id: string): void => {
  const records = getBillingRecords().filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};
