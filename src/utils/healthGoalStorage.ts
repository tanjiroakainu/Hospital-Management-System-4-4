import { HealthGoal } from '../types';

const STORAGE_KEY = 'healthGoals';

export const saveHealthGoal = (goal: HealthGoal): void => {
  const goals = getHealthGoals();
  goals.push(goal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
};

export const getHealthGoals = (): HealthGoal[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getHealthGoalsByPatientId = (patientId: string): HealthGoal[] => {
  return getHealthGoals().filter(g => g.patientId === patientId);
};

export const updateHealthGoal = (id: string, updates: Partial<HealthGoal>): void => {
  const goals = getHealthGoals();
  const index = goals.findIndex(g => g.id === id);
  if (index !== -1) {
    goals[index] = { ...goals[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }
};

export const deleteHealthGoal = (id: string): void => {
  const goals = getHealthGoals().filter(g => g.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
};
