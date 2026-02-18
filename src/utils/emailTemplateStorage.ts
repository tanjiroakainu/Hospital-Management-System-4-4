import { EmailTemplate } from '../types';

export const saveEmailTemplate = (template: EmailTemplate): void => {
  const templates = getEmailTemplates();
  const existingIndex = templates.findIndex(t => t.id === template.id);
  
  if (existingIndex >= 0) {
    templates[existingIndex] = template;
  } else {
    templates.push(template);
  }
  
  localStorage.setItem('emailTemplates', JSON.stringify(templates));
};

export const getEmailTemplates = (): EmailTemplate[] => {
  return JSON.parse(localStorage.getItem('emailTemplates') || '[]');
};

export const getEmailTemplateById = (id: string): EmailTemplate | undefined => {
  const templates = getEmailTemplates();
  return templates.find(t => t.id === id);
};

export const getEmailTemplatesByType = (type: EmailTemplate['type']): EmailTemplate[] => {
  const templates = getEmailTemplates();
  return templates.filter(t => t.type === type && t.isActive);
};

export const deleteEmailTemplate = (id: string): void => {
  const templates = getEmailTemplates();
  const filtered = templates.filter(t => t.id !== id);
  localStorage.setItem('emailTemplates', JSON.stringify(filtered));
};
