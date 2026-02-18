import { HealthTip } from '../types';

export const saveHealthTip = (tip: HealthTip): void => {
  const tips = getHealthTips();
  const existingIndex = tips.findIndex(t => t.id === tip.id);
  
  if (existingIndex >= 0) {
    tips[existingIndex] = tip;
  } else {
    tips.push(tip);
  }
  
  localStorage.setItem('healthTips', JSON.stringify(tips));
};

export const getHealthTips = (): HealthTip[] => {
  return JSON.parse(localStorage.getItem('healthTips') || '[]');
};

export const getActiveHealthTips = (): HealthTip[] => {
  const tips = getHealthTips();
  return tips.filter(t => t.isActive).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const getHealthTipsByCategory = (category: string): HealthTip[] => {
  const tips = getActiveHealthTips();
  return tips.filter(t => t.category === category);
};

export const deleteHealthTip = (id: string): void => {
  const tips = getHealthTips();
  const filtered = tips.filter(t => t.id !== id);
  localStorage.setItem('healthTips', JSON.stringify(filtered));
};
