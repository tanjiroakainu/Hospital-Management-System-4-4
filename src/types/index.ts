export type UserRole = 'patient' | 'doctor' | 'nurse' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth: string;
  phoneNumber: string;
  address: string;
  medicalHistory?: string;
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  licenseNumber: string;
  department: string;
}

export interface Nurse extends User {
  role: 'nurse';
  licenseNumber: string;
  department: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  reason: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  date: string;
  diagnosis: string;
  notes: string;
  prescriptions?: Prescription[];
  createdAt: string;
}

export interface Prescription {
  id: string;
  medicalRecordId: string;
  patientId: string;
  doctorId: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  prescribedDate: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface VitalSigns {
  id: string;
  patientId: string;
  nurseId: string;
  appointmentId?: string;
  date: string;
  bloodPressure: string;
  heartRate: string;
  temperature: string;
  weight?: string;
  height?: string;
  notes?: string;
}

export interface CareNote {
  id: string;
  patientId: string;
  nurseId: string;
  date: string;
  note: string;
  type: 'check-in' | 'care' | 'observation';
}

export interface SystemStats {
  totalUsers: number;
  totalAppointments: number;
  totalDoctors: number;
  totalNurses: number;
  totalPatients: number;
  scheduledAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userRole: UserRole;
  action: string;
  details: string;
  timestamp: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  headDoctorId?: string;
  createdAt: string;
}

export interface SystemSettings {
  hospitalName: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  appointmentDuration: number; // in minutes
}

export interface DoctorSchedule {
  id: string;
  doctorId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface LabResult {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  testName: string;
  testDate: string;
  results: string;
  normalRange?: string;
  status: 'pending' | 'completed' | 'abnormal';
  notes?: string;
  createdAt: string;
}

export interface MedicationAdministration {
  id: string;
  patientId: string;
  nurseId: string;
  prescriptionId: string;
  medication: string;
  dosage: string;
  administeredAt: string;
  route: 'oral' | 'injection' | 'iv' | 'topical' | 'other';
  notes?: string;
}

export interface Shift {
  id: string;
  nurseId: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  type: 'day' | 'night' | 'evening';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: string;
}

export interface HealthTip {
  id: string;
  title: string;
  content: string;
  category: string;
  isActive: boolean;
  createdAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'appointment' | 'reminder' | 'notification' | 'custom';
  isActive: boolean;
  createdAt: string;
}

export interface MaintenanceLog {
  id: string;
  title: string;
  description: string;
  type: 'hardware' | 'software' | 'network' | 'security' | 'other';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  assignedTo?: string;
  completedAt?: string;
  notes?: string;
  createdAt: string;
}

export interface ConsultationNote {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  date: string;
  chiefComplaint: string;
  history: string;
  examination: string;
  assessment: string;
  plan: string;
  followUpDate?: string;
}

export interface Referral {
  id: string;
  patientId: string;
  doctorId: string;
  referredToDoctorId?: string;
  referredToDepartment?: string;
  reason: string;
  priority: 'routine' | 'urgent';
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface PatientAlert {
  id: string;
  patientId: string;
  type: 'allergy' | 'medication' | 'condition' | 'fall-risk' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  isActive: boolean;
  createdBy: string; // user ID
  createdAt: string;
  resolvedAt?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minThreshold: number;
  location: string;
  supplier?: string;
  lastRestocked?: string;
  notes?: string;
}

export interface AppointmentReminder {
  id: string;
  appointmentId: string;
  patientId: string;
  reminderDate: string;
  reminderTime: string;
  method: 'email' | 'sms' | 'push';
  sent: boolean;
  sentAt?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  patientId: string;
  appointmentId?: string;
  amount: number;
  description: string;
  paymentDate: string;
  method: 'cash' | 'card' | 'insurance' | 'online';
  status: 'pending' | 'paid' | 'refunded';
  transactionId?: string;
}

export interface EmergencyContact {
  id: string;
  patientId: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
}

export interface Backup {
  id: string;
  name: string;
  description?: string;
  size: number; // in bytes
  createdAt: string;
  createdBy: string;
  data: Record<string, any>;
}

export interface AuditTrail {
  id: string;
  userId: string;
  userRole: UserRole;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  ipAddress?: string;
  userAgent?: string;
  timestamp: string;
}

export interface BillingRecord {
  id: string;
  patientId: string;
  appointmentId?: string;
  serviceDescription: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid' | 'overdue';
  dueDate: string;
  paymentMethod?: string;
  notes?: string;
  createdAt: string;
}

export interface TreatmentPlan {
  id: string;
  patientId: string;
  doctorId: string;
  title: string;
  diagnosis: string;
  goals: string[];
  interventions: string[];
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'cancelled';
  progress: number; // 0-100
  notes?: string;
  createdAt: string;
}

export interface FollowUpAppointment {
  id: string;
  patientId: string;
  doctorId: string;
  originalAppointmentId: string;
  scheduledDate: string;
  scheduledTime: string;
  reason: string;
  priority: 'routine' | 'urgent';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface PatientDischarge {
  id: string;
  patientId: string;
  appointmentId?: string;
  admittedDate: string;
  dischargeDate: string;
  dischargeBy: string; // nurse ID
  diagnosis: string;
  treatmentSummary: string;
  dischargeInstructions: string;
  medications: string[];
  followUpRequired: boolean;
  followUpDate?: string;
  status: 'pending' | 'completed';
  createdAt: string;
}

export interface Bed {
  id: string;
  bedNumber: string;
  roomNumber: string;
  floor: string;
  department: string;
  type: 'standard' | 'private' | 'icu' | 'isolation';
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientId?: string;
  assignedAt?: string;
  notes?: string;
}

export interface CarePlan {
  id: string;
  patientId: string;
  nurseId: string;
  title: string;
  diagnosis: string;
  goals: string[];
  interventions: string[];
  evaluation: string;
  startDate: string;
  reviewDate: string;
  status: 'active' | 'completed' | 'discontinued';
  createdAt: string;
}

export interface AppointmentReview {
  id: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  rating: number; // 1-5
  comment: string;
  wouldRecommend: boolean;
  createdAt: string;
}

export interface InsuranceInfo {
  id: string;
  patientId: string;
  providerName: string;
  policyNumber: string;
  groupNumber?: string;
  effectiveDate: string;
  expirationDate: string;
  coverageType: 'primary' | 'secondary' | 'tertiary';
  copay?: number;
  deductible?: number;
  isActive: boolean;
  notes?: string;
}

export interface HealthGoal {
  id: string;
  patientId: string;
  title: string;
  description: string;
  targetDate: string;
  currentValue?: number;
  targetValue: number;
  unit: string;
  category: 'weight' | 'exercise' | 'medication' | 'diet' | 'other';
  status: 'active' | 'completed' | 'cancelled';
  progress: number; // 0-100
  createdAt: string;
  completedAt?: string;
}

// New interfaces for additional features
export interface SystemAlert {
  id: string;
  title: string;
  message: string;
  type: 'security' | 'performance' | 'maintenance' | 'critical';
  severity: 'low' | 'medium' | 'high' | 'critical';
  isActive: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  createdAt: string;
}

export interface SecurityEvent {
  id: string;
  userId?: string;
  eventType: 'login' | 'logout' | 'failed-login' | 'permission-denied' | 'data-access' | 'data-modification';
  description: string;
  ipAddress?: string;
  userAgent?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
}

export interface ComplianceReport {
  id: string;
  reportType: 'hipaa' | 'audit' | 'security' | 'data-retention';
  period: string;
  generatedBy: string;
  generatedAt: string;
  findings: string[];
  recommendations: string[];
  status: 'draft' | 'final' | 'archived';
}

export interface TelemedicineSession {
  id: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  sessionDate: string;
  sessionTime: string;
  duration?: number; // in minutes
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  meetingLink?: string;
  recordingUrl?: string;
  notes?: string;
  createdAt: string;
}

export interface MedicalImage {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId?: string;
  imageType: 'x-ray' | 'ct-scan' | 'mri' | 'ultrasound' | 'other';
  title: string;
  description?: string;
  uploadDate: string;
  fileUrl: string;
  fileSize: number;
  notes?: string;
}

export interface ClinicalDecision {
  id: string;
  patientId: string;
  doctorId: string;
  decisionType: 'diagnosis' | 'treatment' | 'medication' | 'referral';
  inputData: Record<string, any>;
  recommendations: string[];
  confidence: number; // 0-100
  source: string;
  createdAt: string;
}

export interface MedicationAdminRecord {
  id: string;
  patientId: string;
  nurseId: string;
  prescriptionId: string;
  medication: string;
  dosage: string;
  route: 'oral' | 'injection' | 'iv' | 'topical' | 'inhalation';
  administeredAt: string;
  administeredBy: string; // nurse ID
  witnessedBy?: string; // another nurse ID
  patientResponse?: string;
  adverseReaction?: boolean;
  notes?: string;
}

export interface QualityChecklist {
  id: string;
  nurseId: string;
  patientId?: string;
  checklistType: 'patient-care' | 'medication' | 'documentation' | 'safety';
  items: QualityChecklistItem[];
  completedAt?: string;
  status: 'pending' | 'completed';
  createdAt: string;
}

export interface QualityChecklistItem {
  id: string;
  description: string;
  completed: boolean;
  notes?: string;
}

export interface PatientSymptom {
  id: string;
  patientId: string;
  symptom: string;
  severity: number; // 1-10
  duration: string;
  onsetDate: string;
  associatedSymptoms?: string[];
  notes?: string;
  createdAt: string;
}

export interface WellnessEntry {
  id: string;
  patientId: string;
  entryDate: string;
  sleepHours?: number;
  exerciseMinutes?: number;
  waterIntake?: number; // in ml
  mood?: 'excellent' | 'good' | 'fair' | 'poor';
  energyLevel?: number; // 1-10
  stressLevel?: number; // 1-10
  notes?: string;
}
