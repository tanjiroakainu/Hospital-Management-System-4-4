import { MaintenanceLog } from '../types';

export const saveMaintenanceLog = (log: MaintenanceLog): void => {
  const logs = getMaintenanceLogs();
  const existingIndex = logs.findIndex(l => l.id === log.id);
  
  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }
  
  localStorage.setItem('maintenanceLogs', JSON.stringify(logs));
};

export const getMaintenanceLogs = (): MaintenanceLog[] => {
  return JSON.parse(localStorage.getItem('maintenanceLogs') || '[]');
};

export const getMaintenanceLogById = (id: string): MaintenanceLog | undefined => {
  const logs = getMaintenanceLogs();
  return logs.find(l => l.id === id);
};

export const deleteMaintenanceLog = (id: string): void => {
  const logs = getMaintenanceLogs();
  const filtered = logs.filter(l => l.id !== id);
  localStorage.setItem('maintenanceLogs', JSON.stringify(filtered));
};
