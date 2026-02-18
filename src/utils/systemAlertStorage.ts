import { SystemAlert } from '../types';

const STORAGE_KEY = 'systemAlerts';

export const saveSystemAlert = (alert: SystemAlert): void => {
  const alerts = getSystemAlerts();
  const existingIndex = alerts.findIndex(a => a.id === alert.id);
  
  if (existingIndex >= 0) {
    alerts[existingIndex] = alert;
  } else {
    alerts.push(alert);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
};

export const getSystemAlerts = (): SystemAlert[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getActiveSystemAlerts = (): SystemAlert[] => {
  return getSystemAlerts().filter(a => a.isActive);
};

export const acknowledgeAlert = (id: string, userId: string): void => {
  const alerts = getSystemAlerts();
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.acknowledgedBy = userId;
    alert.acknowledgedAt = new Date().toISOString();
    saveSystemAlert(alert);
  }
};

export const deleteSystemAlert = (id: string): void => {
  const alerts = getSystemAlerts();
  const filtered = alerts.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
