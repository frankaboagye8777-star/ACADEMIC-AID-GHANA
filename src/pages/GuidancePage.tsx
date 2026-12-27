import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, IMAGES, WHATSAPP_MESSAGES } from '../lib/constants';
import { MediaImage } from '../components/MediaImage';
import { AppointmentForm } from '../components/AppointmentForm';
import { PageMeta } from '../components/PageMeta';

const GUIDANCE_SERVICES = [
  {
    number: '01',
    title: 'Academic Counselling',
    description: 'Confidential discussions to identify academic challenges, build confidence, and create realistic improvement goals.',
  },
  {
    number: '02',
    title: 'Subject Selection Guidance',
    description: 'Structured support matching candidate strengths and future programme aspirations to suitable subject combinations.',
  },
  {
    number: '03',
    title: 'Career Guidance',
    description: 'Exploratory guidance linking SHS, WASSCE, and tertiary pathways with practical career interests in Ghana and abroad.',
  },
  {
    number: '04',
    title: 'Study Timetable Preparation',
    description: 'Custom weekly study timetables balancing school, work, family duties, rest, and high-priority exam subjects.',
  },
  {
    number: '05',
    title: 'Examination Preparation Strategies',
    description: 'Practical methods for past-question revision, note synthesis, time allocation, and managing examination pressure.',
  },
  {
    number: '06',
    title: 'Further Education Guidance',
    description: 'Overview of general options across universities, technical universities, colleges, and vocational pathways.',
  },
  {
    number: '07',
    title: 'Academic Performance Improvement',
    description: 'Targeted diagnostics on recurring subject difficulties and steady accountability routines.',
  },
  {
    number: '08',
    title: 'Post-Examination Opportunities',
    description: 'Thoughtful planning for gap periods, skill development, resit decisions, and next-step admissions preparation.',
  },
];

export function GuidancePage() {
  const scrollToBooking = () => {
    document.getElementById('book-guidance')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageMeta
        title="Educational Guidance & Counselling – Academic Aid Ghana"
        description="Academic counselling, subject selection guidance, career planning, study timetable preparation, and post-examination advice in Dunkwa-on-Offin and online."
      />

      <section className="bg-[#0B3B2E] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#F59E0B] mb-3">
              Educational Guidance Services
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Thoughtful Guidance for Every Academic Decision.
            </h1>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-xl">
              Practical one-on-one counselling covering subject selection, study timetables, exam strategy, career direction, and post-examination pathways.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToBooking}
                className="px-6 py-3 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] transition-smooth cursor-pointer"
              >
                Book a Guidance Session
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.guidance)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth"
              >
                <MessageCircle className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                Chat With an Advisor
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.guidance}
                alt="Ghanaian educational counsellor speaking warmly with a student across a wooden desk"
                className="w-full h-full object-cover"
                fallbackTitle="Educational Guidance"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-bold text-[#0B3B2E]">
              Areas We Support
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Sessions are available in person in Dunkwa-on-Offin, by telephone/WhatsApp, or via online video call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {GUIDANCE_SERVICES.map((item) => (
              <div key={item.number} className="border-t border-slate-200 pt-5">
                <span className="font-mono-tabular text-xs font-medium text-[#D97706]">
                  {item.number}.
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B3B2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book-guidance" className="py-16 bg-[#F4F7F6] border-t border-slate-200">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <AppointmentForm
            appointmentType="Educational Guidance"
            heading="Book a Guidance Session"
            subheading="Choose your preferred topic, consultation date, and mode. Our team will reach out to confirm your session."
            topicOptions={GUIDANCE_SERVICES.map((g) => g.title)}
            buttonLabel="Book a Guidance Session"
          />
        </div>
      </section>
    </>
  );
}
