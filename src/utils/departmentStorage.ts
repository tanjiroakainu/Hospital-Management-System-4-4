import { Department } from '../types';

export const saveDepartment = (department: Department): void => {
  const departments = getDepartments();
  const existingIndex = departments.findIndex(d => d.id === department.id);
  
  if (existingIndex >= 0) {
    departments[existingIndex] = department;
  } else {
    departments.push(department);
  }
  
  localStorage.setItem('departments', JSON.stringify(departments));
};

export const getDepartments = (): Department[] => {
  return JSON.parse(localStorage.getItem('departments') || '[]');
};

export const getDepartmentById = (id: string): Department | undefined => {
  const departments = getDepartments();
  return departments.find(d => d.id === id);
};

export const deleteDepartment = (id: string): void => {
  const departments = getDepartments();
  const filtered = departments.filter(d => d.id !== id);
  localStorage.setItem('departments', JSON.stringify(filtered));
};
