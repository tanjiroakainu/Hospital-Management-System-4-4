import { PatientAlert } from '../types';

export const saveAlert = (alert: PatientAlert): void => {
  const alerts = getAlerts();
  const existingIndex = alerts.findIndex(a => a.id === alert.id);
  
  if (existingIndex >= 0) {
    alerts[existingIndex] = alert;
  } else {
    alerts.push(alert);
  }
  
  localStorage.setItem('patientAlerts', JSON.stringify(alerts));
};

export const getAlerts = (): PatientAlert[] => {
  return JSON.parse(localStorage.getItem('patientAlerts') || '[]');
};

export const getAlertsByPatientId = (patientId: string): PatientAlert[] => {
  const alerts = getAlerts();
  return alerts.filter(a => a.patientId === patientId);
};

export const getUnresolvedAlerts = (): PatientAlert[] => {
  const alerts = getAlerts();
  return alerts.filter(a => !a.isActive);
};

export const resolveAlert = (id: string): void => {
  const alerts = getAlerts();
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.isActive = false;
    alert.resolvedAt = new Date().toISOString();
    saveAlert(alert);
  }
};
