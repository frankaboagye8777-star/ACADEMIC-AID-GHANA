import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS, IMAGES, WHATSAPP_MESSAGES } from '../lib/constants';
import { MediaImage } from '../components/MediaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ApplicationForm } from '../components/ApplicationForm';
import { PageMeta } from '../components/PageMeta';

const WASSCE_FAQS = [
  {
    q: 'Is Academic Aid Ghana authorized as WAEC?',
    a: 'No. Academic Aid Ghana is an independent educational support organisation providing registration guidance, candidate preparation, and tuition. Official registration authority, index numbers, approved examination fees, dates, and eligibility determinations belong exclusively to WAEC.',
  },
  {
    q: 'Where can I confirm current WASSCE private registration fees and deadlines?',
    a: 'Because official fees, closing dates, and eligibility rules may change for each examination series, always verify details against current official WAEC Ghana announcements before making payment.',
  },
  {
    q: 'Can I register for guidance only, or combine guidance with tuition?',
    a: 'You may choose registration guidance alone, subject-specific physical or online tuition, or a combined support package tailored to the subjects you intend to sit.',
  },
  {
    q: 'Which subjects can private WASSCE candidates typically select?',
    a: 'Core subjects generally include Mathematics, English Language, Integrated Science, and Social Studies, alongside approved elective subjects depending on your study track and programme goals. Our advisors help you review subject combinations against WAEC guidelines.',
  },
];

export function WasscePage() {
  const [showForm, setShowForm] = useState(false);

  const openWassceForm = () => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('wassce-application')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <>
      <PageMeta
        title="Private WASSCE Registration Guidance – Academic Aid Ghana"
        description="Structured private WASSCE (Nov/Dec) registration guidance, eligibility review, subject selection advice, and exam preparation support in Dunkwa-on-Offin and online across Ghana."
      />

      {/* Hero */}
      <section className="bg-[#102B50] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-3">
              Private WASSCE Registration Guidance
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Take the Next Step Towards Your Academic Future.
            </h1>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-xl">
              Dedicated candidate support for WASSCE Private (Nov/Dec) applicants—from eligibility review and subject selection guidance through structured examination preparation and tuition.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={openWassceForm}
                className="px-6 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth cursor-pointer"
              >
                Register for WASSCE
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.wassce)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.wassce}
                alt="Ghanaian private WASSCE candidates reviewing past questions and mathematics notebooks"
                className="w-full h-full object-cover"
                fallbackTitle="Private WASSCE Guidance"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Official WAEC Independence Disclaimer */}
      <section className="bg-[#F8F0DB] border-b border-[#D4A843]/40 py-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-[#102B50]">
          <AlertTriangle className="w-5 h-5 text-[#BC9130] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Important Notice:</strong> Academic Aid Ghana provides registration assistance and guidance, not independent WAEC registration authority. Registration requirements, examination dates, approved fees, and eligibility must always be verified against current official WAEC information before publication or payment.
          </p>
        </div>
      </section>

      {/* Core Information Sections */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold text-[#102B50]">
                Introduction to Private WASSCE Candidature
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed">
              <p>
                The West African Senior School Certificate Examination (WASSCE) for Private Candidates offers school leavers, workers, and returning learners an opportunity to improve prior grades or sit approved subjects outside the regular school examination cycle.
              </p>
              <p>
                Our support desk helps you prepare accurately before submitting official entries—reducing avoidable errors in personal details, subject combinations, and preparation timelines.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: '01. Candidate Eligibility Guidance',
                items: [
                  'Understand general private candidate categories',
                  'Review whether required prior records apply to your chosen subjects',
                  'Verify final eligibility rules directly against official WAEC notices',
                ],
              },
              {
                title: '02. Registration Requirements Checklist',
                items: [
                  'Prepare accurate full legal name and date-of-birth consistency',
                  'Review passport photograph and official contact requirements',
                  'Guidance on preparing for biometric capture at authorized centres',
                ],
              },
              {
                title: '03. Subject Selection Guidance',
                items: [
                  'Align Core and Elective subjects with tertiary or career goals',
                  'Avoid incompatible or unintended subject pairings',
                  'Consider realistic study load before finalising entries',
                ],
              },
              {
                title: '04. Registration Support',
                items: [
                  'Step-by-step procedural orientation for private candidates',
                  'Verification review checklist before completing official entry steps',
                  'Reminder support for published examination preparation milestones',
                ],
              },
              {
                title: '05. Examination Preparation',
                items: [
                  'Syllabus-mapped revision timetables and topic checklists',
                  'Worked past-question practice and structured mock examinations',
                  'Time-management and examiner-focused answering strategies',
                ],
              },
              {
                title: '06. Tuition Opportunities',
                items: [
                  'Physical classroom lessons in Dunkwa-on-Offin',
                  'Live online classes accessible nationwide across Ghana',
                  'Private one-on-one coaching and focused revision groups',
                ],
              },
            ].map((block) => (
              <div key={block.title} className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-lg font-bold text-[#102B50] mb-4">
                  {block.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D4A843] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-[#174A7E] text-white rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-bold">
                Need Targeted Tuition Alongside Registration Guidance?
              </h3>
              <p className="mt-2 text-sm text-slate-100 leading-relaxed">
                Explore our Core and Elective subject classes available physically in Dunkwa-on-Offin and online.
              </p>
            </div>
            <Link
              to="/tuition-services"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth whitespace-nowrap shrink-0"
            >
              View Tuition Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* WASSCE Application Form Section */}
      <section id="wassce-application" className="py-16 bg-[#F4F6F9] border-t border-slate-200">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          {!showForm ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                Ready to Apply for WASSCE Guidance?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                Open the candidate application form below to share your details, subjects of interest, and preferred tuition mode. Call {BUSINESS.phoneDisplay} if you prefer telephone guidance.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="px-7 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth cursor-pointer"
                >
                  Register for WASSCE
                </button>
                <Link
                  to="/apply?type=wassce"
                  className="px-6 py-3 text-sm font-semibold text-[#102B50] border border-slate-300 rounded-lg hover:bg-slate-50 transition-smooth"
                >
                  Open Full Application Page
                </Link>
              </div>
            </div>
          ) : (
            <ApplicationForm
              mode="wassce"
              heading="WASSCE Candidate Application Form"
              subheading="Submit your contact details and subjects of interest so our team can contact you with verified guidance."
              submitLabel="Submit WASSCE Application"
            />
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#102B50] text-center mb-10">
            WASSCE Guidance FAQs
          </h2>
          <FaqAccordion items={WASSCE_FAQS} />
        </div>
      </section>
    </>
  );
}
