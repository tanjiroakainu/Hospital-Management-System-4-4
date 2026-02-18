import { User, Patient, Doctor, Nurse } from '../types';

export const saveUser = (user: User | Patient | Doctor | Nurse): void => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === user.id || u.email === user.email);
  
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  
  localStorage.setItem('users', JSON.stringify(users));
};

export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

export const getUserById = (id: string): User | undefined => {
  const users = getUsers();
  return users.find(u => u.id === id);
};

export const getUsersByRole = (role: string): User[] => {
  const users = getUsers();
  return users.filter(u => u.role === role);
};

export const deleteUser = (id: string): void => {
  const users = getUsers();
  const filtered = users.filter(u => u.id !== id);
  localStorage.setItem('users', JSON.stringify(filtered));
};
