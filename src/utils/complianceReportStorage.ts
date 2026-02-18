import { ComplianceReport } from '../types';

const STORAGE_KEY = 'complianceReports';

export const saveComplianceReport = (report: ComplianceReport): void => {
  const reports = getComplianceReports();
  const existingIndex = reports.findIndex(r => r.id === report.id);
  
  if (existingIndex >= 0) {
    reports[existingIndex] = report;
  } else {
    reports.push(report);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
};

export const getComplianceReports = (): ComplianceReport[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getComplianceReportsByType = (reportType: ComplianceReport['reportType']): ComplianceReport[] => {
  return getComplianceReports().filter(r => r.reportType === reportType);
};

export const deleteComplianceReport = (id: string): void => {
  const reports = getComplianceReports();
  const filtered = reports.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
