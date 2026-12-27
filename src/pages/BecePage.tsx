import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, IMAGES, WHATSAPP_MESSAGES } from '../lib/constants';
import { MediaImage } from '../components/MediaImage';
import { ApplicationForm } from '../components/ApplicationForm';
import { PageMeta } from '../components/PageMeta';

export function BecePage() {
  const [showForm, setShowForm] = useState(false);

  const openBeceForm = () => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('bece-enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <>
      <PageMeta
        title="Private BECE Registration Guidance – Academic Aid Ghana"
        description="Supportive private BECE registration guidance, documentation checklists, revision coaching, and tuition opportunities for candidates and guardians across Ghana."
      />

      <section className="bg-[#102B50] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-3">
              Private BECE Registration Guidance
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Supportive Guidance for Private BECE Candidates.
            </h1>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-xl">
              Clear registration assistance, guardian-friendly communication, documentation guidance, and structured subject revision to help private BECE learners prepare with confidence.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={openBeceForm}
                className="px-6 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth cursor-pointer"
              >
                BECE Registration Enquiry
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.bece)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                Chat About BECE
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.bece}
                alt="Ghanaian junior high school students studying attentively with their teacher"
                className="w-full h-full object-cover"
                fallbackTitle="Private BECE Support"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F0DB] border-b border-[#D4A843]/40 py-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-[#102B50]">
          <AlertTriangle className="w-5 h-5 text-[#BC9130] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Official Requirement Notice:</strong> All private BECE eligibility criteria, registration dates, fees, and approved documents must be verified against current official WAEC requirements. Academic Aid Ghana offers independent guidance and tuition, not official WAEC authority.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              Overview of Private BECE Support
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              The Basic Education Certificate Examination (BECE) for Private Candidates provides an important pathway for eligible learners seeking to sit or improve their basic education qualification. We work closely with candidates and parents or guardians to ensure every preparation step is clear and calm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Eligibility Guidance',
                text: 'Clarify whether private BECE candidature fits the learner’s age, prior schooling history, and current official WAEC guidelines before enrolling.',
              },
              {
                title: 'Registration Information',
                text: 'Understand the sequence of private registration stages, timelines to monitor, and where official announcements are published.',
              },
              {
                title: 'Required Documentation Checklist',
                text: 'A clear list of items candidates and guardians typically prepare offline for official entry—without uploading sensitive IDs to our website.',
              },
              {
                title: 'Candidate & Guardian Support',
                text: 'Where candidates are minors, we encourage parent or guardian involvement for enquiries, schedules, and academic updates.',
              },
              {
                title: 'Examination Preparation',
                text: 'Age-appropriate study plans, steady revision routines, and guided mock practice to reduce exam anxiety and improve accuracy.',
              },
              {
                title: 'Subject Revision & Tuition',
                text: 'Targeted support in Mathematics, English Language, Integrated Science, Social Studies, and approved subjects physically or online.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-6">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D4A843] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#102B50]">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/tuition-services"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#102B50] rounded-lg hover:bg-[#174A7E] transition-smooth"
            >
              Explore BECE Tuition Options
            </Link>
            <Link
              to="/educational-guidance"
              className="px-6 py-3 text-sm font-semibold text-[#102B50] border border-slate-300 rounded-lg hover:bg-[#F4F6F9] transition-smooth"
            >
              Book Academic Counselling
            </Link>
          </div>
        </div>
      </section>

      <section id="bece-enquiry-form" className="py-16 bg-[#F4F6F9] border-t border-slate-200">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          {!showForm ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102B50]">
                Start a Private BECE Registration Enquiry
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                Parents, guardians, and eligible candidates can submit a quick enquiry below to receive clear follow-up support.
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-6 px-7 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth cursor-pointer"
              >
                BECE Registration Enquiry
              </button>
            </div>
          ) : (
            <ApplicationForm
              mode="bece"
              heading="BECE Candidate Enquiry Form"
              subheading="Include a parent or guardian name where the learner is under 18 years old."
              submitLabel="Submit BECE Enquiry"
            />
          )}
        </div>
      </section>
    </>
  );
}
