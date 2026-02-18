import { SystemSettings } from '../types';

const DEFAULT_SETTINGS: SystemSettings = {
  hospitalName: 'AzureVault Medical Center',
  address: '123 Medical Center Drive',
  phone: '+1 (555) 123-4567',
  email: 'info@azurevault.com',
  workingHours: '08:00-18:00',
  appointmentDuration: 30,
};

export const getSystemSettings = (): SystemSettings => {
  const settings = localStorage.getItem('systemSettings');
  if (settings) {
    return JSON.parse(settings);
  }
  // Initialize with default settings
  saveSystemSettings(DEFAULT_SETTINGS);
  return DEFAULT_SETTINGS;
};

export const saveSystemSettings = (settings: SystemSettings): void => {
  localStorage.setItem('systemSettings', JSON.stringify(settings));
};
