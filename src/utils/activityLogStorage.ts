import { ActivityLog } from '../types';

export const saveActivityLog = (log: ActivityLog): void => {
  const logs = getActivityLogs();
  logs.push(log);
  // Keep only last 1000 logs
  const recentLogs = logs.slice(-1000);
  localStorage.setItem('activityLogs', JSON.stringify(recentLogs));
};

export const getActivityLogs = (): ActivityLog[] => {
  return JSON.parse(localStorage.getItem('activityLogs') || '[]');
};

export const getActivityLogsByUserId = (userId: string): ActivityLog[] => {
  const logs = getActivityLogs();
  return logs.filter(log => log.userId === userId);
};

export const getRecentActivityLogs = (limit: number = 50): ActivityLog[] => {
  const logs = getActivityLogs();
  return logs.slice(-limit).reverse();
};
