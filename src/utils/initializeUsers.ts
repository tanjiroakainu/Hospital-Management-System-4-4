import { Patient, Doctor, Nurse, User } from '../types';
import { saveUser, getUsers } from './storage';

type UserWithPassword = (User | Doctor | Nurse | Patient) & { password: string };

const DEFAULT_USERS: UserWithPassword[] = [
  {
    id: 'admin-1',
    email: 'admin@gmail.com',
    name: 'Admin User',
    role: 'admin',
    password: 'admin123',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'doctor-1',
    email: 'doctor@gmail.com',
    name: 'Dr. John Smith',
    role: 'doctor',
    password: 'doctor123',
    specialization: 'Cardiology',
    licenseNumber: 'DOC-12345',
    department: 'Cardiology',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'nurse-1',
    email: 'nurse@gmail.com',
    name: 'Nurse Jane Doe',
    role: 'nurse',
    password: 'nurse123',
    licenseNumber: 'NUR-12345',
    department: 'General',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'patient-1',
    email: 'patient@gmail.com',
    name: 'Patient Test User',
    role: 'patient',
    password: 'patient123',
    dateOfBirth: '1990-01-01',
    phoneNumber: '123-456-7890',
    address: '123 Main St, City, State 12345',
    medicalHistory: 'No significant medical history',
    createdAt: new Date().toISOString(),
  },
];

export const initializeDefaultUsers = (): void => {
  const existingUsers = getUsers();
  const passwords = JSON.parse(localStorage.getItem('userPasswords') || '{}');
  
  // Always ensure default users exist with correct credentials
  DEFAULT_USERS.forEach(user => {
    // Check if user exists by email
    const existingUser = existingUsers.find(u => u.email === user.email);
    
    if (!existingUser) {
      // User doesn't exist, create it
      const userWithoutPassword = { ...user };
      delete (userWithoutPassword as any).password;
      saveUser(userWithoutPassword as Patient | Doctor | Nurse | User);
    } else {
      // User exists, ensure it has the correct ID and data structure
      // Update user data to match default structure (but preserve if user was modified)
      const userWithoutPassword = { ...user };
      delete (userWithoutPassword as any).password;
      
      // Merge existing user data with default structure
      const updatedUser = {
        ...userWithoutPassword,
        ...existingUser,
        id: user.id, // Always use default ID
        email: user.email, // Always use default email
        role: user.role, // Always use default role
      };
      
      saveUser(updatedUser as Patient | Doctor | Nurse | User);
    }
    
    // Always set the password for default users
    passwords[user.email] = user.password;
  });
  
  localStorage.setItem('userPasswords', JSON.stringify(passwords));
};

export const verifyPassword = (email: string, password: string): boolean => {
  const passwords = JSON.parse(localStorage.getItem('userPasswords') || '{}');
  return passwords[email] === password;
};
