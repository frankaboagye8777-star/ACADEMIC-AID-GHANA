import { Link } from 'react-router-dom';
import { CalendarCheck, Check, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS, IMAGES, WHATSAPP_MESSAGES } from '../lib/constants';
import { MediaImage } from '../components/MediaImage';
import { AppointmentForm } from '../components/AppointmentForm';
import { PageMeta } from '../components/PageMeta';

export function BiometricPage() {
  const scrollToBooking = () => {
    document.getElementById('book-biometric')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageMeta
        title="Biometric Registration Services – Academic Aid Ghana"
        description="Book scheduled biometric registration assistance and procedural guidance in Dunkwa-on-Offin. We never collect fingerprints or sensitive ID scans online."
      />

      <section className="bg-[#102B50] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-3">
              Biometric Registration Services
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Organized Support for Biometric Registration Procedures
            </h1>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-xl">
              Book a guided appointment for candidate preparation, procedural walkthroughs, and pre-registration checklist checks so you arrive ready for official biometric verification.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToBooking}
                className="px-6 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth cursor-pointer"
              >
                Book Biometric Assistance
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.biometric)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.biometric}
                alt="Support officer assisting a student candidate with a printed registration checklist"
                className="w-full h-full object-cover"
                fallbackTitle="Biometric Registration Support"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              Service Overview &amp; Procedure Guidance
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Official biometric registration can feel daunting for first-time private examination candidates. Our appointment-based assistance explains the steps clearly, helps confirm your general preparation checklist, and coordinates scheduling support.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'Pre-appointment briefing on what to expect at authorized registration sessions',
                'Checklists confirming required details match accurately across candidate records',
                'Organized appointment scheduling to minimise unnecessary wait times',
                'Clear communication for parents and guardians assisting younger candidates',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D4A843] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#102B50]">
                <ShieldCheck className="w-5 h-5 text-[#174A7E]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">Strict Candidate Privacy Protection</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                For your safety, Academic Aid Ghana <strong>never collects</strong> fingerprint images, biometric templates, passwords, or copies of sensitive identity documents through ordinary website forms. Only basic contact and preferred appointment details are submitted online.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#102B50] font-semibold text-sm">
                <CalendarCheck className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                Direct Assistance Contact
              </div>
              <p className="text-sm text-slate-600">
                Location: {BUSINESS.location}
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-medium pt-1">
                <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-1.5 text-[#174A7E] hover:text-[#102B50] tabular-nums">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.biometric)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#16A34A] hover:underline tabular-nums"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {BUSINESS.whatsappNumber}
                </a>
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                Read our <Link to="/privacy-policy" className="underline text-[#174A7E]">Privacy Policy</Link> to learn how appointment details are handled.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="book-biometric" className="py-16 bg-[#F4F6F9] border-t border-slate-200">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <AppointmentForm
            appointmentType="Biometric Assistance"
            heading="Book Biometric Assistance"
            subheading="Request an appointment slot and our team will confirm your time and checklist."
            topicOptions={[
              'WASSCE Private Biometric Guidance',
              'BECE Private Biometric Guidance',
              'Pre-Registration Document Checklist Review',
              'General Registration Procedure Support',
            ]}
            buttonLabel="Book Biometric Assistance"
            privacyNote="Do not enter fingerprint data, biometric templates, passwords, or national ID numbers in this form. All official biometric capture occurs solely at authorized sessions."
          />
        </div>
      </section>
    </>
  );
}
