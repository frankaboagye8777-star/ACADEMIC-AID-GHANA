import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { db, getFriendlyErrorMessage } from '../lib/firebase';
import {
  generateReferenceNumber,
  LIMITS,
  validateOptionalEmail,
  validatePhone,
} from '../lib/validation';
import type { AppointmentMode, AppointmentType } from '../types';
import { SubmissionSuccess } from './SubmissionSuccess';

interface AppointmentFormProps {
  appointmentType: AppointmentType;
  heading: string;
  subheading: string;
  topicOptions: string[];
  buttonLabel: string;
  privacyNote?: string;
}

export function AppointmentForm({
  appointmentType,
  heading,
  subheading,
  topicOptions,
  buttonLabel,
  privacyNote,
}: AppointmentFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [topic, setTopic] = useState(topicOptions[0] || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (9:00 AM – 12:00 PM)');
  const [mode, setMode] = useState<AppointmentMode>('In-Person (Dunkwa-on-Offin)');
  const [notes, setNotes] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setTopic(topicOptions[0] || '');
    setPreferredDate('');
    setPreferredTime('Morning (9:00 AM – 12:00 PM)');
    setMode('In-Person (Dunkwa-on-Offin)');
    setNotes('');
    setPrivacyConsent(false);
    setErrors({});
    setSubmitError('');
    setSubmittedRef(null);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < LIMITS.fullNameMin) {
      next.fullName = 'Please enter your full name.';
    }
    if (!validatePhone(phone)) {
      next.phone = 'Enter a valid telephone number (e.g., 0555778319).';
    }
    if (!validateOptionalEmail(email)) {
      next.email = 'Enter a valid email address or leave blank.';
    }
    if (location.trim().length < LIMITS.locationMin) {
      next.location = 'Please enter your town or city.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please select a preferred appointment date.';
    }
    if (!privacyConsent) {
      next.privacyConsent = 'Please confirm privacy consent to submit your request.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    const referenceNumber = generateReferenceNumber();
    const payload = {
      referenceNumber,
      appointmentType,
      fullName: fullName.trim().slice(0, LIMITS.fullNameMax),
      phone: phone.trim().slice(0, LIMITS.phoneMax),
      email: email.trim().slice(0, LIMITS.emailMax),
      location: location.trim().slice(0, LIMITS.locationMax),
      topic: (topic || topicOptions[0] || appointmentType).slice(0, LIMITS.topicMax),
      preferredDate: preferredDate.trim().slice(0, LIMITS.dateMax),
      preferredTime: preferredTime.trim().slice(0, LIMITS.timeMax),
      mode,
      notes: notes.trim().slice(0, LIMITS.notesMax),
      privacyConsent: true,
      status: 'New' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'appointments', referenceNumber), payload);
      setSubmittedRef(referenceNumber);
    } catch (err) {
      console.error('Appointment submission error:', err);
      setSubmitError(getFriendlyErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <SubmissionSuccess
        title="Appointment Request Received"
        referenceNumber={submittedRef}
        summary={`Your ${appointmentType.toLowerCase()} request for ${preferredDate} (${mode}) has been recorded. Our team will confirm the exact time with you shortly.`}
        whatsappContext={`a ${appointmentType.toLowerCase()} appointment request`}
        onReset={resetForm}
        resetLabel="Book Another Appointment"
      />
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-[#0B3B2E] bg-white border border-slate-300 rounded-lg focus:border-[#146B54] focus:ring-2 focus:ring-[#146B54]/15 transition-smooth placeholder:text-slate-400';
  const labelBase = 'block text-sm font-medium text-[#0B3B2E] mb-1.5';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="border-b border-slate-200 pb-4">
        <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">{heading}</h2>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{subheading}</p>
      </div>

      {privacyNote && (
        <div className="flex items-start gap-2.5 text-xs text-[#0B3B2E] bg-[#FEF3C7]/55 border border-[#F59E0B]/40 rounded-lg px-4 py-3">
          <ShieldCheck className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{privacyNote}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`appt-name-${appointmentType}`} className={labelBase}>
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`appt-name-${appointmentType}`}
            type="text"
            maxLength={LIMITS.fullNameMax}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputBase}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor={`appt-phone-${appointmentType}`} className={labelBase}>
            Telephone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id={`appt-phone-${appointmentType}`}
            type="tel"
            maxLength={LIMITS.phoneMax}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0555778319"
            className={inputBase}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`appt-email-${appointmentType}`} className={labelBase}>
            Email Address <span className="text-xs font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id={`appt-email-${appointmentType}`}
            type="email"
            maxLength={LIMITS.emailMax}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputBase}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`appt-location-${appointmentType}`} className={labelBase}>
            Current Location <span className="text-red-600">*</span>
          </label>
          <input
            id={`appt-location-${appointmentType}`}
            type="text"
            maxLength={LIMITS.locationMax}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Dunkwa-on-Offin"
            className={inputBase}
          />
          {errors.location && <p className="mt-1 text-xs text-red-700">{errors.location}</p>}
        </div>

        <div>
          <label htmlFor={`appt-topic-${appointmentType}`} className={labelBase}>
            Service Focus
          </label>
          <select
            id={`appt-topic-${appointmentType}`}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={inputBase}
          >
            {topicOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`appt-mode-${appointmentType}`} className={labelBase}>
            Preferred Mode
          </label>
          <select
            id={`appt-mode-${appointmentType}`}
            value={mode}
            onChange={(e) => setMode(e.target.value as AppointmentMode)}
            className={inputBase}
          >
            <option value="In-Person (Dunkwa-on-Offin)">In-Person (Dunkwa-on-Offin)</option>
            <option value="Phone / WhatsApp">Phone / WhatsApp</option>
            <option value="Online Video">Online Video</option>
          </select>
        </div>

        <div>
          <label htmlFor={`appt-date-${appointmentType}`} className={labelBase}>
            Preferred Date <span className="text-red-600">*</span>
          </label>
          <input
            id={`appt-date-${appointmentType}`}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={inputBase}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor={`appt-time-${appointmentType}`} className={labelBase}>
            Preferred Time Window
          </label>
          <select
            id={`appt-time-${appointmentType}`}
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className={inputBase}
          >
            <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
            <option value="Afternoon (12:00 PM – 3:00 PM)">Afternoon (12:00 PM – 3:00 PM)</option>
            <option value="Late Afternoon (3:00 PM – 5:30 PM)">Late Afternoon (3:00 PM – 5:30 PM)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`appt-notes-${appointmentType}`} className={labelBase}>
          Additional Notes <span className="text-xs font-normal text-slate-500">(optional)</span>
        </label>
        <textarea
          id={`appt-notes-${appointmentType}`}
          rows={3}
          maxLength={LIMITS.notesMax}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly describe what you need help with. Do not share passwords or ID card numbers."
          className={inputBase}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 accent-[#0B3B2E] w-4 h-4 shrink-0"
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy-policy" className="text-[#146B54] font-medium underline">
              Privacy Policy
            </Link>{' '}
            and consent to Academic Aid Ghana contacting me about this appointment.{' '}
            <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1 text-xs text-red-700">{errors.privacyConsent}</p>
        )}
      </div>

      {Object.keys(errors).length > 0 && !submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <span>
            Please complete the {Object.keys(errors).length} required{' '}
            {Object.keys(errors).length === 1 ? 'field' : 'fields'} highlighted above.
          </span>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] disabled:opacity-60 disabled:cursor-not-allowed transition-smooth cursor-pointer"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Sending Request...' : buttonLabel}
      </button>
    </form>
  );
}
