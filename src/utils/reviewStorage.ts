import { AppointmentReview } from '../types';

const STORAGE_KEY = 'appointmentReviews';

export const saveReview = (review: AppointmentReview): void => {
  const reviews = getReviews();
  reviews.push(review);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
};

export const getReviews = (): AppointmentReview[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getReviewsByPatientId = (patientId: string): AppointmentReview[] => {
  return getReviews().filter(r => r.patientId === patientId);
};

export const getReviewsByDoctorId = (doctorId: string): AppointmentReview[] => {
  return getReviews().filter(r => r.doctorId === doctorId);
};

export const getReviewsByAppointmentId = (appointmentId: string): AppointmentReview | undefined => {
  return getReviews().find(r => r.appointmentId === appointmentId);
};

export const updateReview = (id: string, updates: Partial<AppointmentReview>): void => {
  const reviews = getReviews();
  const index = reviews.findIndex(r => r.id === id);
  if (index !== -1) {
    reviews[index] = { ...reviews[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }
};

export const deleteReview = (id: string): void => {
  const reviews = getReviews().filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
};
