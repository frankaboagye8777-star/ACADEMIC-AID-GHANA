import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { db, getFriendlyErrorMessage } from '../lib/firebase';
import { SERVICE_OPTIONS } from '../lib/constants';
import {
  generateReferenceNumber,
  LIMITS,
  validateOptionalEmail,
  validateOptionalPhone,
  validatePhone,
} from '../lib/validation';
import { useCatalog } from '../context/CatalogContext';
import type { ApplicationType, ExamCategory, TuitionMode } from '../types';
import { SubmissionSuccess } from './SubmissionSuccess';

interface ApplicationFormProps {
  mode?: ApplicationType;
  submitLabel?: string;
  heading?: string;
  subheading?: string;
}

export function ApplicationForm({
  mode = 'general',
  submitLabel,
  heading,
  subheading,
}: ApplicationFormProps) {
  const { subjects: catalogSubjects } = useCatalog();
  const activeSubjects = catalogSubjects.filter((s) => s.active);

  const initialExamCategory: ExamCategory =
    mode === 'bece' ? 'BECE Private' : mode === 'wassce' ? 'WASSCE Private' : 'WASSCE Private';

  const initialServices: string[] =
    mode === 'wassce'
      ? ['Private WASSCE Registration Guidance']
      : mode === 'bece'
        ? ['Private BECE Registration Guidance']
        : mode === 'tuition'
          ? ['Physical Tuition (Dunkwa-on-Offin)']
          : [];

  const [fullName, setFullName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'' | 'Male' | 'Female' | 'Prefer not to say'>('');
  const [location, setLocation] = useState('');
  const [examCategory, setExamCategory] = useState<ExamCategory>(initialExamCategory);
  const [servicesRequired, setServicesRequired] = useState<string[]>(initialServices);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [tuitionMode, setTuitionMode] = useState<TuitionMode>(
    mode === 'tuition' ? 'Physical' : 'Both',
  );
  const [preferredSchedule, setPreferredSchedule] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const isTuition = mode === 'tuition';

  const toggleItem = (
    list: string[],
    value: string,
    max: number,
    setter: (next: string[]) => void,
  ) => {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
      return;
    }
    if (list.length < max) {
      setter([...list, value]);
    }
  };

  const resetForm = () => {
    setFullName('');
    setGuardianName('');
    setPhone('');
    setWhatsapp('');
    setEmail('');
    setDateOfBirth('');
    setGender('');
    setLocation('');
    setExamCategory(initialExamCategory);
    setServicesRequired(initialServices);
    setSelectedSubjects([]);
    setTuitionMode(mode === 'tuition' ? 'Physical' : 'Both');
    setPreferredSchedule('');
    setPreferredDate('');
    setMessage('');
    setPrivacyConsent(false);
    setErrors({});
    setSubmitError('');
    setSubmittedRef(null);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < LIMITS.fullNameMin) {
      next.fullName = 'Please enter the candidate’s full name (at least 2 characters).';
    }
    if (!validatePhone(phone)) {
      next.phone = 'Enter a valid telephone number (e.g., 0555778319 or +233555778319).';
    }
    if (!validateOptionalPhone(whatsapp)) {
      next.whatsapp = 'Enter a valid WhatsApp number or leave this field blank.';
    }
    if (!validateOptionalEmail(email)) {
      next.email = 'Enter a valid email address or leave this field blank.';
    }
    if (location.trim().length < LIMITS.locationMin) {
      next.location = 'Please enter your town, city, or residential location.';
    }
    if (!isTuition && servicesRequired.length === 0) {
      next.servicesRequired = 'Select at least one service you require.';
    }
    if (isTuition && selectedSubjects.length === 0) {
      next.subjects = 'Please select at least one subject for tuition.';
    }
    if (!privacyConsent) {
      next.privacyConsent = 'You must agree to the Privacy Policy before submitting.';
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
    const docId = referenceNumber;

    const servicesList =
      servicesRequired.length > 0
        ? servicesRequired.slice(0, LIMITS.servicesMax)
        : [isTuition ? 'Tuition Services' : 'Academic Support Enquiry'];

    const payload = {
      referenceNumber,
      applicationType: mode,
      fullName: fullName.trim().slice(0, LIMITS.fullNameMax),
      guardianName: guardianName.trim().slice(0, LIMITS.guardianNameMax),
      phone: phone.trim().slice(0, LIMITS.phoneMax),
      whatsapp: whatsapp.trim().slice(0, LIMITS.phoneMax),
      email: email.trim().slice(0, LIMITS.emailMax),
      dateOfBirth: dateOfBirth.trim().slice(0, LIMITS.dateMax),
      gender,
      location: location.trim().slice(0, LIMITS.locationMax),
      examCategory,
      servicesRequired: servicesList,
      subjects: selectedSubjects.slice(0, LIMITS.subjectsMax),
      tuitionMode,
      preferredSchedule: preferredSchedule.trim().slice(0, LIMITS.scheduleMax),
      preferredDate: preferredDate.trim().slice(0, LIMITS.dateMax),
      message: message.trim().slice(0, LIMITS.messageMax),
      privacyConsent: true,
      status: 'New' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'applications', docId), payload);
      setSubmittedRef(referenceNumber);
    } catch (err) {
      console.error('Application submission error:', err);
      setSubmitError(getFriendlyErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <SubmissionSuccess
        title={isTuition ? 'Tuition Application Received' : 'Application Submitted Successfully'}
        referenceNumber={submittedRef}
        summary={`Thank you, ${fullName.trim()}. Your ${examCategory} request has been securely recorded in our database.`}
        whatsappContext={
          isTuition ? 'a tuition enrolment application' : `a ${examCategory} application`
        }
        onReset={resetForm}
        resetLabel="Submit Another Application"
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
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8"
    >
      {(heading || subheading) && (
        <div className="border-b border-slate-200 pb-5">
          {heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3B2E]">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{subheading}</p>
          )}
        </div>
      )}

      {/* Personal Information */}
      <fieldset className="space-y-5">
        <legend className="text-base font-semibold text-[#0B3B2E] pb-2 border-b border-slate-100 w-full">
          {isTuition ? 'Student & Contact Details' : 'Personal Information'}
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor={`fullName-${mode}`} className={labelBase}>
              {isTuition ? 'Student Full Name' : 'Full Name'} <span className="text-red-600">*</span>
            </label>
            <input
              id={`fullName-${mode}`}
              type="text"
              required
              maxLength={LIMITS.fullNameMax}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Kwame Mensah"
              className={inputBase}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor={`guardianName-${mode}`} className={labelBase}>
              Parent / Guardian Name <span className="text-xs font-normal text-slate-500">(optional, for minors)</span>
            </label>
            <input
              id={`guardianName-${mode}`}
              type="text"
              maxLength={LIMITS.guardianNameMax}
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              placeholder="Required if applicant is under 18"
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor={`phone-${mode}`} className={labelBase}>
              Telephone Number <span className="text-red-600">*</span>
            </label>
            <input
              id={`phone-${mode}`}
              type="tel"
              required
              maxLength={LIMITS.phoneMax}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0555778319"
              className={inputBase}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor={`whatsapp-${mode}`} className={labelBase}>
              WhatsApp Number <span className="text-xs font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id={`whatsapp-${mode}`}
              type="tel"
              maxLength={LIMITS.phoneMax}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+233..."
              className={inputBase}
            />
            {errors.whatsapp && (
              <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>
            )}
          </div>

          <div>
            <label htmlFor={`email-${mode}`} className={labelBase}>
              Email Address <span className="text-xs font-normal text-slate-500">(optional)</span>
            </label>
            <input
              id={`email-${mode}`}
              type="email"
              maxLength={LIMITS.emailMax}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputBase}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor={`location-${mode}`} className={labelBase}>
              Residential Location <span className="text-red-600">*</span>
            </label>
            <input
              id={`location-${mode}`}
              type="text"
              required
              maxLength={LIMITS.locationMax}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Dunkwa-on-Offin, Kumasi, Accra"
              className={inputBase}
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-700">{errors.location}</p>
            )}
          </div>

          {!isTuition && (
            <>
              <div>
                <label htmlFor={`dob-${mode}`} className={labelBase}>
                  Date of Birth <span className="text-xs font-normal text-slate-500">(optional)</span>
                </label>
                <input
                  id={`dob-${mode}`}
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor={`gender-${mode}`} className={labelBase}>
                  Gender <span className="text-xs font-normal text-slate-500">(optional)</span>
                </label>
                <select
                  id={`gender-${mode}`}
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value as '' | 'Male' | 'Female' | 'Prefer not to say')
                  }
                  className={inputBase}
                >
                  <option value="">Select (optional)</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </>
          )}
        </div>
      </fieldset>

      {/* Application Details */}
      <fieldset className="space-y-5">
        <legend className="text-base font-semibold text-[#0B3B2E] pb-2 border-b border-slate-100 w-full">
          Application Details
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor={`examCategory-${mode}`} className={labelBase}>
              Examination Category <span className="text-red-600">*</span>
            </label>
            <select
              id={`examCategory-${mode}`}
              value={examCategory}
              onChange={(e) => setExamCategory(e.target.value as ExamCategory)}
              className={inputBase}
            >
              <option value="WASSCE Private">WASSCE Private</option>
              <option value="BECE Private">BECE Private</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor={`tuitionMode-${mode}`} className={labelBase}>
              Preferred Tuition Mode <span className="text-red-600">*</span>
            </label>
            <select
              id={`tuitionMode-${mode}`}
              value={tuitionMode}
              onChange={(e) => setTuitionMode(e.target.value as TuitionMode)}
              className={inputBase}
            >
              <option value="Physical">Physical (Dunkwa-on-Offin)</option>
              <option value="Online">Online (Ghana &amp; International)</option>
              <option value="Both">Both Physical &amp; Online</option>
              <option value="Private One-on-One">Private One-on-One Tuition</option>
              <option value="Group Tuition">Group Tuition</option>
              {!isTuition && <option value="Not Applicable">Not Applicable (Registration Only)</option>}
            </select>
          </div>

          {isTuition ? (
            <div className="md:col-span-2">
              <label htmlFor={`schedule-${mode}`} className={labelBase}>
                Preferred Lesson Schedule <span className="text-xs font-normal text-slate-500">(optional)</span>
              </label>
              <input
                id={`schedule-${mode}`}
                type="text"
                maxLength={LIMITS.scheduleMax}
                value={preferredSchedule}
                onChange={(e) => setPreferredSchedule(e.target.value)}
                placeholder="e.g., Weekday evenings (4pm – 6pm) or Saturday mornings"
                className={inputBase}
              />
            </div>
          ) : (
            <div className="md:col-span-2">
              <label htmlFor={`preferredDate-${mode}`} className={labelBase}>
                Preferred Consultation Date <span className="text-xs font-normal text-slate-500">(optional)</span>
              </label>
              <input
                id={`preferredDate-${mode}`}
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className={`${inputBase} max-w-xs`}
              />
            </div>
          )}
        </div>

        {!isTuition && (
          <div>
            <span className={labelBase}>
              Services Required <span className="text-red-600">*</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
              {SERVICE_OPTIONS.map((service) => {
                const checked = servicesRequired.includes(service);
                return (
                  <label
                    key={service}
                    className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-smooth ${
                      checked
                        ? 'border-[#146B54] bg-[#146B54]/5 text-[#0B3B2E] font-medium'
                        : 'border-slate-200 hover:bg-[#F4F7F6] text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(
                          servicesRequired,
                          service,
                          LIMITS.servicesMax,
                          setServicesRequired,
                        )
                      }
                      className="mt-0.5 accent-[#0B3B2E]"
                    />
                    <span>{service}</span>
                  </label>
                );
              })}
            </div>
            {errors.servicesRequired && (
              <p className="mt-1.5 text-xs text-red-700">{errors.servicesRequired}</p>
            )}
          </div>
        )}

        <div>
          <span className={labelBase}>
            Subjects Interested In{' '}
            {isTuition ? (
              <span className="text-red-600">*</span>
            ) : (
              <span className="text-xs font-normal text-slate-500">(optional, up to 20)</span>
            )}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-2">
            {activeSubjects.map((subj) => {
              const checked = selectedSubjects.includes(subj.name);
              return (
                <label
                  key={subj.id}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm cursor-pointer transition-smooth ${
                    checked
                      ? 'border-[#F59E0B] bg-[#FEF3C7]/55 text-[#0B3B2E] font-medium'
                      : 'border-slate-200 hover:bg-[#F4F7F6] text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleItem(
                        selectedSubjects,
                        subj.name,
                        LIMITS.subjectsMax,
                        setSelectedSubjects,
                      )
                    }
                    className="accent-[#0B3B2E]"
                  />
                  <span className="truncate">{subj.name}</span>
                </label>
              );
            })}
          </div>
          {errors.subjects && (
            <p className="mt-1.5 text-xs text-red-700">{errors.subjects}</p>
          )}
        </div>

        <div>
          <label htmlFor={`message-${mode}`} className={labelBase}>
            Additional Information <span className="text-xs font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id={`message-${mode}`}
            rows={4}
            maxLength={LIMITS.messageMax}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your goals, previous examination series, or specific questions. Do not enter passwords or ID card numbers."
            className={inputBase}
          />
        </div>
      </fieldset>

      {/* Privacy Notice & Consent */}
      <div className="space-y-4 pt-2 border-t border-slate-200">
        <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-[#F4F7F6] rounded-lg px-4 py-3">
          <ShieldCheck className="w-4 h-4 text-[#146B54] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Please do not submit fingerprint images, biometric templates, passwords, or sensitive identity documents through this form. Information submitted here is restricted to authorized Academic Aid Ghana staff only.
          </p>
        </div>

        <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 accent-[#0B3B2E] w-4 h-4 shrink-0"
          />
          <span>
            I consent to Academic Aid Ghana collecting and storing this information solely to respond to my enquiry or application in accordance with the{' '}
            <Link to="/privacy-policy" className="text-[#146B54] font-medium underline hover:text-[#0B3B2E]">
              Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-xs text-red-700">{errors.privacyConsent}</p>
        )}
      </div>

      {Object.keys(errors).length > 0 && !submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <span>
            Please correct the {Object.keys(errors).length} highlighted{' '}
            {Object.keys(errors).length === 1 ? 'field' : 'fields'} above before submitting.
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

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] disabled:opacity-60 disabled:cursor-not-allowed transition-smooth cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {submitting
            ? 'Saving Application...'
            : submitLabel || (isTuition ? 'Submit Tuition Application' : 'Submit Application')}
        </button>
        <p className="text-xs text-slate-500">
          Fields marked with <span className="text-red-600">*</span> are required.
        </p>
      </div>
    </form>
  );
}
