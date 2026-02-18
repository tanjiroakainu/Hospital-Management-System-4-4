# AzureVault

A comprehensive healthcare management system built with React, TypeScript, and Vite. AzureVault provides secure, role-based access for managing patient appointments, medical records, and healthcare operations.

## Features

### Patient Registration
- Patients can register themselves with personal information
- Registration includes: name, email, password, date of birth, phone number, address, and optional medical history
- Only patients can self-register

### User Management (Admin Only)
- Admins can add users with different roles:
  - **Doctor**: Requires specialization, license number, and department
  - **Nurse**: Requires license number and department
  - **Patient**: Requires date of birth, phone number, and address
- View all users organized by role
- Delete users from the system

### Appointment Booking (Patients)
- Book appointments with available doctors
- Select doctor by specialization and department
- Choose date and time for appointments
- Provide reason for visit
- Automatic conflict detection (prevents double-booking)
- View upcoming and past appointments
- Cancel scheduled appointments

### Appointment Management (Doctors)
- View all appointments assigned to the doctor
- Filter appointments by status (scheduled, completed, cancelled)
- Access patient information and medical history
- Mark appointments as completed
- Cancel appointments
- View appointment details including patient contact information

### Appointment Viewing (Nurses)
- View all appointments across the system
- Filter appointments by status
- See patient and doctor information
- Access patient contact details
- Support appointment management operations

### Patient Profile Management
- View personal information
- Edit profile details (name, email, phone, address, medical history)
- Update medical history

### Role-Based Access
- **Admin**: Full system access, user management
- **Doctor**: Manage appointments, view patient records, update appointment status
- **Nurse**: View all appointments, assist with patient care
- **Patient**: Book appointments, view appointment history, manage profile

## Project Structure

```
src/
├── components/
│   ├── admin/
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminDashboard.css
│   │   ├── UserManagement.tsx
│   │   └── UserManagement.css
│   ├── doctor/
│   │   ├── DoctorDashboard.tsx
│   │   ├── DoctorDashboard.css
│   │   ├── DoctorAppointments.tsx
│   │   └── DoctorAppointments.css
│   ├── nurse/
│   │   ├── NurseDashboard.tsx
│   │   ├── NurseDashboard.css
│   │   ├── NurseAppointments.tsx
│   │   └── NurseAppointments.css
│   ├── patient/
│   │   ├── PatientDashboard.tsx
│   │   ├── PatientDashboard.css
│   │   ├── PatientRegistration.tsx
│   │   ├── PatientRegistration.css
│   │   ├── BookAppointment.tsx
│   │   ├── BookAppointment.css
│   │   ├── PatientAppointments.tsx
│   │   ├── PatientAppointments.css
│   │   ├── PatientProfile.tsx
│   │   └── PatientProfile.css
│   ├── Layout.tsx
│   ├── Layout.css
│   ├── Login.tsx
│   ├── Login.css
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx
├── types/
│   └── index.ts
├── utils/
│   ├── storage.ts
│   └── appointmentStorage.ts
├── App.tsx
├── App.css
└── main.tsx
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## System Flow

1. **Patient Registration**: Patients register themselves through the registration page
2. **Login**: All users (patients, doctors, nurses, admins) login with their credentials
3. **Role-Based Dashboard**: After login, users are redirected to their role-specific dashboard
4. **Appointment Booking**: Patients can book appointments with doctors, selecting date, time, and providing reason
5. **Appointment Management**: Doctors can view, filter, and update appointment statuses
6. **Appointment Viewing**: Nurses can view all appointments to assist with patient care
7. **Profile Management**: Patients can view and update their personal information
8. **User Management**: Admins can add doctors, nurses, and patients through the user management interface
9. **Data Storage**: All data is stored in browser localStorage (for demo purposes)

## Purpose of Each Role

- **Patient**: Book appointments, view medical records, manage personal information
- **Doctor**: Manage patient appointments, view patient records, provide consultations
- **Nurse**: Assist with patient care, manage appointments, support doctors
- **Admin**: Manage all users, oversee system operations, maintain records
