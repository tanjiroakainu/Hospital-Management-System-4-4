import { Referral } from '../types';

export const saveReferral = (referral: Referral): void => {
  const referrals = getReferrals();
  const existingIndex = referrals.findIndex(r => r.id === referral.id);
  
  if (existingIndex >= 0) {
    referrals[existingIndex] = referral;
  } else {
    referrals.push(referral);
  }
  
  localStorage.setItem('referrals', JSON.stringify(referrals));
};

export const getReferrals = (): Referral[] => {
  return JSON.parse(localStorage.getItem('referrals') || '[]');
};

export const getReferralsByPatientId = (patientId: string): Referral[] => {
  const referrals = getReferrals();
  return referrals.filter(r => r.patientId === patientId);
};

export const getReferralsByDoctorId = (doctorId: string): Referral[] => {
  const referrals = getReferrals();
  return referrals.filter(r => r.doctorId === doctorId || r.referredToDoctorId === doctorId);
};

export const updateReferralStatus = (id: string, status: Referral['status']): void => {
  const referrals = getReferrals();
  const referral = referrals.find(r => r.id === id);
  if (referral) {
    referral.status = status;
    saveReferral(referral);
  }
};
