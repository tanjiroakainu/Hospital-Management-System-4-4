import { EmergencyContact } from '../types';

export const saveEmergencyContact = (contact: EmergencyContact): void => {
  const contacts = getEmergencyContacts();
  const existingIndex = contacts.findIndex(c => c.id === contact.id);
  
  if (existingIndex >= 0) {
    contacts[existingIndex] = contact;
  } else {
    contacts.push(contact);
  }
  
  localStorage.setItem('emergencyContacts', JSON.stringify(contacts));
};

export const getEmergencyContacts = (): EmergencyContact[] => {
  return JSON.parse(localStorage.getItem('emergencyContacts') || '[]');
};

export const getEmergencyContactsByPatientId = (patientId: string): EmergencyContact[] => {
  const contacts = getEmergencyContacts();
  return contacts.filter(c => c.patientId === patientId);
};

export const getPrimaryEmergencyContact = (patientId: string): EmergencyContact | undefined => {
  const contacts = getEmergencyContactsByPatientId(patientId);
  return contacts.find(c => c.isPrimary);
};

export const deleteEmergencyContact = (id: string): void => {
  const contacts = getEmergencyContacts();
  const filtered = contacts.filter(c => c.id !== id);
  localStorage.setItem('emergencyContacts', JSON.stringify(filtered));
};
