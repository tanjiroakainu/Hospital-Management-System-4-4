import { Payment } from '../types';

export const savePayment = (payment: Payment): void => {
  const payments = getPayments();
  const existingIndex = payments.findIndex(p => p.id === payment.id);
  
  if (existingIndex >= 0) {
    payments[existingIndex] = payment;
  } else {
    payments.push(payment);
  }
  
  localStorage.setItem('payments', JSON.stringify(payments));
};

export const getPayments = (): Payment[] => {
  return JSON.parse(localStorage.getItem('payments') || '[]');
};

export const getPaymentsByPatientId = (patientId: string): Payment[] => {
  const payments = getPayments();
  return payments.filter(p => p.patientId === patientId);
};

export const updatePaymentStatus = (id: string, status: Payment['status']): void => {
  const payments = getPayments();
  const payment = payments.find(p => p.id === id);
  if (payment) {
    payment.status = status;
    savePayment(payment);
  }
};
