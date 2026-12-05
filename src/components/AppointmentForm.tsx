import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Phone, MessageCircle } from 'lucide-react';
import { CLINIC_BRANCHES } from '../data/clinicInfo.ts';
import { TREATMENT_CATEGORIES, TREATMENTS } from '../data/treatments.ts';
import {
  CLINIC_LOCATIONS,
  PREFERRED_TIME_SLOTS,
  isValidEmail,
  normalizeAndValidatePhone,
} from '../server/clinicConstants.ts';

interface AppointmentFormProps {
  defaultLocation?: string;
  defaultTreatment?: string;
}

interface SubmissionSuccess {
  id: string;
  reference_code: string;
  clinic_location: string;
  preferred_date: string;
  preferred_time: string;
}

export function AppointmentForm({
  defaultLocation = CLINIC_LOCATIONS[0],
  defaultTreatment = '',
}: AppointmentFormProps) {
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [clinicLocation, setClinicLocation] = useState(
    (CLINIC_LOCATIONS as readonly string[]).includes(defaultLocation)
      ? defaultLocation
      : CLINIC_LOCATIONS[0],
  );
  const [treatment, setTreatment] = useState(defaultTreatment || 'Dental Implants Consultation');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>(PREFERRED_TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(null);

  const selectedBranch =
    CLINIC_BRANCHES.find((b) => b.selectValue === clinicLocation) ?? CLINIC_BRANCHES[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorText(null);

    if (patientName.trim().length < 2) {
      setErrorText('Please enter the patient’s full name (at least 2 characters).');
      return;
    }

    const phoneValidation = normalizeAndValidatePhone(phone);
    if (!phoneValidation.valid) {
      setErrorText(phoneValidation.error || 'Please enter a valid phone number.');
      return;
    }

    if (!isValidEmail(email)) {
      setErrorText('Please enter a valid email address.');
      return;
    }

    if (!preferredDate || preferredDate < todayStr) {
      setErrorText('Please select today or a future preferred appointment date.');
      return;
    }

    if (!consent) {
      setErrorText('Please confirm privacy consent so our team can contact you.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_name: patientName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          clinic_location: clinicLocation,
          treatment,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          message: message.trim(),
          consent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorText(data.error || 'Unable to submit appointment request.');
        return;
      }

      setSuccessData(data as SubmissionSuccess);
      setPatientName('');
      setPhone('');
      setEmail('');
      setPreferredDate('');
      setMessage('');
      setConsent(false);
    } catch {
      setErrorText(
        'Network error while sending your request. Please call +91 88834 39111 or +91 86905 90009 directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="bg-white border border-[#2A9D98]/35 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2A9D98] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-[Manrope] text-xl font-bold text-[#142B45]">
              Appointment Enquiry Received
            </h3>
            <p className="text-sm text-[#263442]/80 mt-1 leading-relaxed">
              Thank you. Your request has been recorded securely. Our clinic coordinator will call
              or message you to confirm your final appointment slot.
            </p>
          </div>
        </div>

        <div className="bg-[#F1F5F7] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="block text-xs text-[#263442]/65">Reference ID</span>
            <span className="font-mono font-medium text-[#142B45] tabular-nums">
              {successData.reference_code}
            </span>
          </div>
          <div>
            <span className="block text-xs text-[#263442]/65">Preferred Slot</span>
            <span className="font-medium text-[#142B45] tabular-nums">
              {successData.preferred_date} · {successData.preferred_time}
            </span>
          </div>
          <div className="sm:col-span-2">
            <span className="block text-xs text-[#263442]/65">Selected Clinic</span>
            <span className="font-medium text-[#142B45]">{successData.clinic_location}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="px-4 py-2.5 text-sm font-semibold text-[#142B45] bg-[#F1F5F7] hover:bg-[#e4ecf0] rounded-lg transition-colors"
          >
            Submit Another Enquiry
          </button>
          <a
            href={selectedBranch.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {selectedBranch.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#263442]/12 rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
          Request an Appointment
        </h3>
        <p className="text-sm text-[#263442]/75">
          Select your preferred Janakpuri clinic and convenient timing. Please avoid entering
          sensitive medical records in the enquiry message.
        </p>
      </div>

      {errorText && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-900"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-name" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Patient Name <span className="text-[#2A9D98]">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            required
            maxLength={120}
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98] focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="appt-phone" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Mobile Number <span className="text-[#2A9D98]">*</span>
          </label>
          <input
            id="appt-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98] focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-email" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Email Address <span className="text-[#2A9D98]">*</span>
          </label>
          <input
            id="appt-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98] focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="appt-location" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Preferred Clinic Location <span className="text-[#2A9D98]">*</span>
          </label>
          <select
            id="appt-location"
            value={clinicLocation}
            onChange={(e) => setClinicLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          >
            {CLINIC_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <label
            htmlFor="appt-treatment"
            className="block text-sm font-medium text-[#142B45] mb-1.5"
          >
            Treatment Required <span className="text-[#2A9D98]">*</span>
          </label>
          <select
            id="appt-treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          >
            <option value="General Consultation / Not Sure">General Consultation / Not Sure</option>
            <option value="Dental Implants Consultation">Dental Implants Consultation</option>
            {TREATMENT_CATEGORIES.map((cat) => (
              <optgroup key={cat.id} label={`${cat.code}. ${cat.name}`}>
                {TREATMENTS.filter((t) => t.categoryId === cat.id).map((t) => (
                  <option key={t.slug} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Preferred Date <span className="text-[#2A9D98]">*</span>
          </label>
          <input
            id="appt-date"
            type="date"
            required
            min={todayStr}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          />
        </div>

        <div>
          <label htmlFor="appt-time" className="block text-sm font-medium text-[#142B45] mb-1.5">
            Preferred Time <span className="text-[#2A9D98]">*</span>
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          >
            {PREFERRED_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="appt-message" className="block text-sm font-medium text-[#142B45] mb-1.5">
          Additional Message (Optional)
        </label>
        <textarea
          id="appt-message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Brief note about your preferred timing or general enquiry (no detailed medical records required)..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#263442]/80 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 rounded border-[#263442]/30 text-[#2A9D98] focus:ring-[#2A9D98]"
        />
        <span>
          I consent to FLOSS Dental Janakpuri contacting me via phone, WhatsApp, or email to confirm
          my appointment enquiry.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] disabled:opacity-60 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] focus-visible:ring-offset-2"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? 'Submitting Request...' : 'Submit Appointment Request'}</span>
        </button>

        <a
          href={selectedBranch.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2A9D98] hover:text-[#142B45] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Or message {selectedBranch.shortName} on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
