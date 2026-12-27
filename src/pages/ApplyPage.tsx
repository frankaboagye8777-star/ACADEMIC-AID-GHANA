import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS, WHATSAPP_MESSAGES } from '../lib/constants';
import { ApplicationForm } from '../components/ApplicationForm';
import { PageMeta } from '../components/PageMeta';
import type { ApplicationType } from '../types';

export function ApplyPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const mode: ApplicationType =
    typeParam === 'wassce' || typeParam === 'bece' || typeParam === 'tuition'
      ? typeParam
      : 'general';

  const titleMap: Record<ApplicationType, string> = {
    general: 'Online Candidate Application',
    wassce: 'WASSCE Private Candidate Application',
    bece: 'BECE Private Candidate Enquiry',
    tuition: 'Tuition Enrolment Application',
  };

  return (
    <>
      <PageMeta
        title="Apply Online – Academic Aid Ghana"
        description="Submit your private WASSCE or BECE registration guidance enquiry, tuition application, or consultation request online and receive a unique reference number."
      />

      <section className="bg-[#102B50] text-white py-12 lg:py-16">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-2">
            Apply Online <span aria-hidden="true" className="mx-1.5 text-white/40">·</span> Secure Submission
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {titleMap[mode]}
          </h1>
          <p className="mt-3 text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Complete the form below to receive a unique application reference number. Only authorized Academic Aid Ghana staff can view your submitted details.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F6F9]">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ApplicationForm key={mode} mode={mode} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#102B50]">
                Need Help Completing This Form?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach our team directly for quick assistance with subject selections, schedules, or private examination guidance.
              </p>
              <div className="space-y-2.5 pt-1 text-sm">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2.5 font-medium text-[#102B50] hover:text-[#174A7E] py-1 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    mode === 'wassce'
                      ? WHATSAPP_MESSAGES.wassce
                      : mode === 'bece'
                        ? WHATSAPP_MESSAGES.bece
                        : mode === 'tuition'
                          ? WHATSAPP_MESSAGES.tuition
                          : WHATSAPP_MESSAGES.general,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-medium text-[#16A34A] hover:underline py-1 tabular-nums"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp: {BUSINESS.whatsappNumber}
                </a>
              </div>
            </div>

            <div className="bg-[#102B50] text-white rounded-xl p-6 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#D4A843]">What Happens Next?</h3>
              <ol className="text-xs text-slate-200 space-y-2 leading-relaxed list-decimal list-inside">
                <li>Your application is saved securely in our database.</li>
                <li>You receive a unique reference number on screen.</li>
                <li>Our team contacts you by phone or WhatsApp to confirm next steps.</li>
                <li>All official WAEC dates and fees are verified before any payment.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
