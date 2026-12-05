export const CLINIC_LOCATIONS = [
  'Location 1: A1B/126A, Opp. A1B DDA Market, Janakpuri',
  'Location 2: C2A/231A, Opp. Delhi Jal Board, Lal Sain Mandir Marg, Janakpuri',
] as const;

export type ClinicLocationValue = (typeof CLINIC_LOCATIONS)[number];

export const APPOINTMENT_STATUSES = [
  'pending',
  'contacted',
  'completed',
  'cancelled',
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const PREFERRED_TIME_SLOTS = [
  '09:00 AM – 11:00 AM',
  '11:00 AM – 01:00 PM',
  '01:00 PM – 03:00 PM',
  '03:00 PM – 05:00 PM',
  '05:00 PM – 08:00 PM',
  '08:00 PM – 09:00 PM (Evening Surgical Enquiry)',
] as const;

export interface AppointmentRecord {
  id: string;
  reference_code: string;
  patient_name: string;
  phone: string;
  email: string;
  clinic_location: string;
  treatment: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  status: AppointmentStatus;
  created_at: string;
}

export function normalizeAndValidatePhone(rawPhone: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = rawPhone.trim();
  const digits = trimmed.replace(/[^\d]/g, '');

  // Accept 10-digit Indian mobile numbers (starting 6-9) or +91 / 91 prefixed 12-digit numbers
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return { valid: true, normalized: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` };
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    const local = digits.slice(2);
    return { valid: true, normalized: `+91 ${local.slice(0, 5)} ${local.slice(5)}` };
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    const local = digits.slice(1);
    return { valid: true, normalized: `+91 ${local.slice(0, 5)} ${local.slice(5)}` };
  }
  if (trimmed.startsWith('+') && digits.length >= 10 && digits.length <= 15) {
    return { valid: true, normalized: `+${digits}` };
  }

  return {
    valid: false,
    normalized: trimmed,
    error: 'Please enter a valid 10-digit Indian mobile number or international number with country code.',
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}
