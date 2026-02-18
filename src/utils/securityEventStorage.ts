import { SecurityEvent } from '../types';

const STORAGE_KEY = 'securityEvents';

export const saveSecurityEvent = (event: SecurityEvent): void => {
  const events = getSecurityEvents();
  events.push(event);
  // Keep only last 1000 events
  if (events.length > 1000) {
    events.shift();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const getSecurityEvents = (): SecurityEvent[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getSecurityEventsByType = (eventType: SecurityEvent['eventType']): SecurityEvent[] => {
  return getSecurityEvents().filter(e => e.eventType === eventType);
};

export const getSecurityEventsBySeverity = (severity: SecurityEvent['severity']): SecurityEvent[] => {
  return getSecurityEvents().filter(e => e.severity === severity);
};

export const filterSecurityEvents = (filters: {
  eventType?: SecurityEvent['eventType'];
  severity?: SecurityEvent['severity'];
  userId?: string;
  startDate?: string;
  endDate?: string;
}): SecurityEvent[] => {
  let events = getSecurityEvents();
  
  if (filters.eventType) {
    events = events.filter(e => e.eventType === filters.eventType);
  }
  if (filters.severity) {
    events = events.filter(e => e.severity === filters.severity);
  }
  if (filters.userId) {
    events = events.filter(e => e.userId === filters.userId);
  }
  if (filters.startDate) {
    events = events.filter(e => e.timestamp >= filters.startDate!);
  }
  if (filters.endDate) {
    events = events.filter(e => e.timestamp <= filters.endDate!);
  }
  
  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
