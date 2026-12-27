import { useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, ExternalLink, Loader2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { db, getFriendlyErrorMessage } from '../lib/firebase';
import { buildWhatsAppUrl, BUSINESS, SERVICE_OPTIONS, WHATSAPP_MESSAGES } from '../lib/constants';
import {
  generateReferenceNumber,
  LIMITS,
  validateOptionalEmail,
  validatePhone,
} from '../lib/validation';
import { SubmissionSuccess } from '../components/SubmissionSuccess';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceOfInterest, setServiceOfInterest] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setServiceOfInterest(SERVICE_OPTIONS[0]);
    setMessage('');
    setErrors({});
    setSubmitError('');
    setSubmittedRef(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const next: Record<string, string> = {};

    if (fullName.trim().length < LIMITS.fullNameMin) {
      next.fullName = 'Please enter your full name.';
    }
    if (!validatePhone(phone)) {
      next.phone = 'Enter a valid phone number (e.g., 0555778319).';
    }
    if (!validateOptionalEmail(email)) {
      next.email = 'Enter a valid email address or leave blank.';
    }
    if (message.trim().length < 5) {
      next.message = 'Please enter a short message (at least 5 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    const referenceNumber = generateReferenceNumber();
    try {
      await setDoc(doc(db, 'messages', referenceNumber), {
        referenceNumber,
        fullName: fullName.trim().slice(0, LIMITS.fullNameMax),
        phone: phone.trim().slice(0, LIMITS.phoneMax),
        email: email.trim().slice(0, LIMITS.emailMax),
        serviceOfInterest: serviceOfInterest.slice(0, 120),
        message: message.trim().slice(0, LIMITS.messageMax),
        status: 'New',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedRef(referenceNumber);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSubmitError(getFriendlyErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-[#102B50] bg-white border border-slate-300 rounded-lg focus:border-[#174A7E] focus:ring-2 focus:ring-[#174A7E]/15 transition-smooth placeholder:text-slate-400';

  const { lat, lng } = BUSINESS.mapCoords;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.04}%2C${lat - 0.03}%2C${lng + 0.04}%2C${lat + 0.03}&layer=mapnik&marker=${lat}%2C${lng}`;
  const externalMapUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=14/${lat}/${lng}`;

  return (
    <>
      <PageMeta
        title="Contact Us – Academic Aid Ghana | Dunkwa-on-Offin"
        description="Contact Academic Aid Ghana on 0555778319 or WhatsApp +233555778319. Located in Dunkwa-on-Offin, Ghana, West Africa."
      />

      <section className="bg-[#102B50] text-white py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-2">
            Contact Us
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold">
            Speak With Academic Aid Ghana
          </h1>
          <p className="mt-4 text-slate-200 text-base max-w-2xl leading-relaxed">
            Have questions about private WASSCE or BECE registration guidance, biometric support, tuition schedules, or educational counselling? Reach out by phone, WhatsApp, or the form below.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            {submittedRef ? (
              <SubmissionSuccess
                title="Message Sent Successfully"
                referenceNumber={submittedRef}
                summary={`Thank you, ${fullName.trim()}. We have received your enquiry regarding ${serviceOfInterest}.`}
                whatsappContext="a contact enquiry"
                onReset={resetForm}
                resetLabel="Send Another Message"
              />
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#102B50]">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your enquiry and our team will respond directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#102B50] mb-1.5">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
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
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#102B50] mb-1.5">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={LIMITS.phoneMax}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0555778319"
                      className={inputBase}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#102B50] mb-1.5">
                      Email Address <span className="text-xs font-normal text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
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
                    <label htmlFor="contact-service" className="block text-sm font-medium text-[#102B50] mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      value={serviceOfInterest}
                      onChange={(e) => setServiceOfInterest(e.target.value)}
                      className={inputBase}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#102B50] mb-1.5">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can Academic Aid Ghana assist you?"
                    className={inputBase}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                </div>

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
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] disabled:opacity-60 disabled:cursor-not-allowed transition-smooth cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#102B50]">
                  {BUSINESS.name}
                </h2>
                <p className="text-sm font-medium text-[#BC9130] mt-1">
                  {BUSINESS.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#174A7E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Telephone</p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-[#102B50] hover:text-[#174A7E] tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#102B50] hover:text-[#16A34A] tabular-nums"
                    >
                      {BUSINESS.whatsappNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4A843] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Location</p>
                    <p className="font-semibold text-[#102B50]">{BUSINESS.location}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Please call or message ahead to confirm directions for in-person visits.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map centered on Dunkwa-on-Offin */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#102B50]">
                  Dunkwa-on-Offin Area Map
                </span>
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#174A7E] hover:underline"
                >
                  Open Larger Map
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative h-72 w-full bg-slate-100">
                <iframe
                  title="Map centred on Dunkwa-on-Offin, Ghana"
                  src={osmEmbedUrl}
                  loading="lazy"
                  className="w-full h-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
