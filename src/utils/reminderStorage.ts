import { AppointmentReminder } from '../types';

export const saveReminder = (reminder: AppointmentReminder): void => {
  const reminders = getReminders();
  const existingIndex = reminders.findIndex(r => r.id === reminder.id);
  
  if (existingIndex >= 0) {
    reminders[existingIndex] = reminder;
  } else {
    reminders.push(reminder);
  }
  
  localStorage.setItem('appointmentReminders', JSON.stringify(reminders));
};

export const getReminders = (): AppointmentReminder[] => {
  return JSON.parse(localStorage.getItem('appointmentReminders') || '[]');
};

export const getRemindersByPatientId = (patientId: string): AppointmentReminder[] => {
  const reminders = getReminders();
  return reminders.filter(r => r.patientId === patientId);
};

export const getRemindersByAppointmentId = (appointmentId: string): AppointmentReminder[] => {
  const reminders = getReminders();
  return reminders.filter(r => r.appointmentId === appointmentId);
};

export const updateReminderStatus = (id: string, sentAt?: string): void => {
  const reminders = getReminders();
  const reminder = reminders.find(r => r.id === id);
  if (reminder) {
    reminder.sent = true;
    if (sentAt) {
      reminder.sentAt = sentAt;
    }
    saveReminder(reminder);
  }
};
