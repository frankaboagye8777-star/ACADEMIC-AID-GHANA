import { Check, Laptop, MapPin, MessageCircle, User, Users, FileCheck } from 'lucide-react';
import { buildWhatsAppUrl, IMAGES, WHATSAPP_MESSAGES } from '../lib/constants';
import { useCatalog } from '../context/CatalogContext';
import { MediaImage } from '../components/MediaImage';
import { ApplicationForm } from '../components/ApplicationForm';
import { PageMeta } from '../components/PageMeta';

const DELIVERY_MODES = [
  {
    icon: MapPin,
    label: 'A. Physical Tuition',
    description: 'Structured classroom-based tuition at our study environment in Dunkwa-on-Offin.',
  },
  {
    icon: Laptop,
    label: 'B. Online Tuition',
    description: 'Interactive online lessons accessible to learners across Ghana and internationally.',
  },
  {
    icon: User,
    label: 'C. Private Tuition',
    description: 'Personalised one-on-one coaching focused on individual pace and weak topic areas.',
  },
  {
    icon: Users,
    label: 'D. Group Tuition',
    description: 'Collaborative small-group learning encouraging peer discussion and steady revision.',
  },
  {
    icon: FileCheck,
    label: 'E. Examination Preparation',
    description: 'Targeted revision cycles, mock examinations, worked past-question practice, and exam techniques.',
  },
];

export function TuitionPage() {
  const { subjects } = useCatalog();
  const coreSubjects = subjects.filter((s) => s.active && s.category === 'Core');
  const electiveSubjects = subjects.filter((s) => s.active && s.category !== 'Core');

  const scrollToForm = () => {
    document.getElementById('tuition-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageMeta
        title="Tuition Services – Physical & Online Classes | Academic Aid Ghana"
        description="Quality WASSCE and BECE tuition in Mathematics, English, Integrated Science, Social Studies, and elective subjects. Physical classes in Dunkwa-on-Offin and online across Ghana."
      />

      <section className="bg-[#0B3B2E] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#F59E0B] mb-3">
              Tuition Services
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Quality Tuition. Better Understanding. Excellent Results.
            </h1>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-xl">
              Clear, syllabus-focused lessons for core and elective subjects—offered physically in Dunkwa-on-Offin and live online for candidates across Ghana and abroad.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="px-6 py-3 text-sm font-semibold text-[#0B3B2E] bg-[#F59E0B] rounded-lg hover:bg-[#D97706] transition-smooth cursor-pointer"
              >
                Enrol for Tuition
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.tuition)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth"
              >
                <MessageCircle className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                Ask About Schedules
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-white/15">
              <MediaImage
                src={IMAGES.tuition}
                alt="Ghanaian tutor explaining algebra on a whiteboard to attentive students"
                className="w-full h-full object-cover"
                fallbackTitle="Academic Aid Ghana Tuition"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Covered */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-bold text-[#0B3B2E]">
              Academic Subjects Offered
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Instruction spans Core and Elective subjects aligned with current examination syllabuses. Subject availability can be confirmed when you submit your application.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#0B3B2E] text-white rounded-xl p-7">
              <h3 className="font-display text-xl font-bold text-[#F59E0B] mb-5">
                Core Subjects
              </h3>
              <ul className="space-y-3">
                {coreSubjects.map((s) => (
                  <li key={s.id} className="flex items-center justify-between border-b border-white/10 pb-2.5 text-sm">
                    <span className="flex items-center gap-2.5 font-medium">
                      <Check className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                      {s.name}
                    </span>
                    <span className="text-xs text-slate-300">{s.levels}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-[#F4F7F6] border border-slate-200 rounded-xl p-7">
              <h3 className="font-display text-xl font-bold text-[#0B3B2E] mb-5">
                Elective &amp; Other Subjects
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {electiveSubjects.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-2.5 text-sm text-slate-800 border-b border-slate-200/80 pb-2.5"
                  >
                    <Check className="w-4 h-4 text-[#146B54] shrink-0" aria-hidden="true" />
                    <span>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition Delivery Modes */}
      <section className="py-16 bg-[#F4F7F6] border-y border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0B3B2E] mb-10">
            Flexible Tuition Delivery Modes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {DELIVERY_MODES.map(({ icon: Icon, label, description }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
                <Icon className="w-5 h-5 text-[#146B54] mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-[#0B3B2E]">{label}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition Registration Form */}
      <section id="tuition-form" className="py-16 lg:py-20 bg-white">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <ApplicationForm
            mode="tuition"
            heading="Tuition Registration Form"
            subheading="Complete the form below with the student’s details, subjects required, preferred delivery mode, and schedule."
            submitLabel="Submit Tuition Application"
          />
        </div>
      </section>
    </>
  );
}
