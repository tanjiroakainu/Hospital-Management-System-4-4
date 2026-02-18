import { AuditTrail } from '../types';

const STORAGE_KEY = 'auditTrails';

export const saveAuditTrail = (audit: AuditTrail): void => {
  const audits = getAuditTrails();
  audits.push(audit);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(audits));
};

export const getAuditTrails = (): AuditTrail[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getAuditTrailsByUserId = (userId: string): AuditTrail[] => {
  return getAuditTrails().filter(a => a.userId === userId);
};

export const getAuditTrailsByResource = (resourceType: string, resourceId: string): AuditTrail[] => {
  return getAuditTrails().filter(a => a.resourceType === resourceType && a.resourceId === resourceId);
};

export const filterAuditTrails = (filters: {
  userId?: string;
  resourceType?: string;
  action?: string;
  startDate?: string;
  endDate?: string;
}): AuditTrail[] => {
  let audits = getAuditTrails();
  
  if (filters.userId) {
    audits = audits.filter(a => a.userId === filters.userId);
  }
  if (filters.resourceType) {
    audits = audits.filter(a => a.resourceType === filters.resourceType);
  }
  if (filters.action) {
    audits = audits.filter(a => a.action === filters.action);
  }
  if (filters.startDate) {
    audits = audits.filter(a => a.timestamp >= filters.startDate!);
  }
  if (filters.endDate) {
    audits = audits.filter(a => a.timestamp <= filters.endDate!);
  }
  
  return audits.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
