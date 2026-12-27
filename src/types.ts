import { Timestamp } from 'firebase/firestore';

export type ApplicationStatus =
  | 'New'
  | 'Contacted'
  | 'Pending'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export type ExamCategory = 'WASSCE Private' | 'BECE Private' | 'Other';

export type ApplicationType = 'general' | 'wassce' | 'bece' | 'tuition';

export type TuitionMode =
  | 'Physical'
  | 'Online'
  | 'Both'
  | 'Private One-on-One'
  | 'Group Tuition'
  | 'Not Applicable';

export type AppointmentType = 'Biometric Assistance' | 'Educational Guidance';

export type AppointmentMode =
  | 'In-Person (Dunkwa-on-Offin)'
  | 'Phone / WhatsApp'
  | 'Online Video';

export interface CandidateApplication {
  id: string;
  referenceNumber: string;
  applicationType: ApplicationType;
  fullName: string;
  guardianName?: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: '' | 'Male' | 'Female' | 'Prefer not to say';
  location: string;
  examCategory: ExamCategory;
  servicesRequired: string[];
  subjects: string[];
  tuitionMode: TuitionMode;
  preferredSchedule?: string;
  preferredDate?: string;
  message?: string;
  privacyConsent: boolean;
  status: ApplicationStatus;
  adminNotes?: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface ServiceAppointment {
  id: string;
  referenceNumber: string;
  appointmentType: AppointmentType;
  fullName: string;
  phone: string;
  email?: string;
  location: string;
  topic: string;
  preferredDate: string;
  preferredTime?: string;
  mode: AppointmentMode;
  notes?: string;
  privacyConsent: boolean;
  status: ApplicationStatus;
  adminNotes?: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface ContactMessage {
  id: string;
  referenceNumber: string;
  fullName: string;
  phone: string;
  email?: string;
  serviceOfInterest: string;
  message: string;
  status: ApplicationStatus;
  adminNotes?: string;
  createdAt?: Timestamp | Date | null;
  updatedAt?: Timestamp | Date | null;
}

export interface TuitionSubject {
  id: string;
  name: string;
  category: 'Core' | 'Elective & Other';
  levels: string;
  active: boolean;
  updatedAt?: Timestamp | Date | null;
}

export interface ServiceDescriptionItem {
  id: string;
  title: string;
  shortDescription: string;
  updatedAt?: Timestamp | Date | null;
}
