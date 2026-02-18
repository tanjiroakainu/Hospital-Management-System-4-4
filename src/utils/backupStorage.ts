import { Backup } from '../types';

const STORAGE_KEY = 'backups';

export const saveBackup = (backup: Backup): void => {
  const backups = getBackups();
  backups.push(backup);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(backups));
};

export const getBackups = (): Backup[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteBackup = (id: string): void => {
  const backups = getBackups().filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(backups));
};

export const restoreBackup = (backup: Backup): void => {
  try {
    // backup.data is already Record<string, any>
    Object.keys(backup.data).forEach(key => {
      localStorage.setItem(key, JSON.stringify(backup.data[key]));
    });
  } catch (error) {
    throw new Error('Failed to restore backup');
  }
};
