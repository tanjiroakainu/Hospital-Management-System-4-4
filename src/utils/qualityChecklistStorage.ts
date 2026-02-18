import { QualityChecklist } from '../types';

const STORAGE_KEY = 'qualityChecklists';

export const saveQualityChecklist = (checklist: QualityChecklist): void => {
  const checklists = getQualityChecklists();
  const existingIndex = checklists.findIndex(c => c.id === checklist.id);
  
  if (existingIndex >= 0) {
    checklists[existingIndex] = checklist;
  } else {
    checklists.push(checklist);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists));
};

export const getQualityChecklists = (): QualityChecklist[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getQualityChecklistsByNurseId = (nurseId: string): QualityChecklist[] => {
  return getQualityChecklists().filter(c => c.nurseId === nurseId);
};

export const deleteQualityChecklist = (id: string): void => {
  const checklists = getQualityChecklists();
  const filtered = checklists.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
