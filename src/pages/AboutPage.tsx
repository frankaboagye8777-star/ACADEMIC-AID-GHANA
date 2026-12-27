import { Link } from 'react-router-dom';
import { Globe, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS, IMAGES } from '../lib/constants';
import { MediaImage } from '../components/MediaImage';
import { PageMeta } from '../components/PageMeta';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us – Academic Aid Ghana"
        description="Learn about Academic Aid Ghana, our educational support mission in Dunkwa-on-Offin, and our commitment to students and private examination candidates across Ghana and online."
      />

      <section className="bg-[#102B50] text-white py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#D4A843] mb-3">
              About Us <span aria-hidden="true" className="mx-1.5 text-white/40">·</span> {BUSINESS.shortLocation}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Dedicated to Clear Guidance and Accessible Learning
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Academic Aid Ghana is an educational support organisation built to help students, school leavers, and private examination candidates navigate registration processes and prepare confidently for academic progression.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200">
              <MediaImage
                src={IMAGES.tuition}
                alt="Ghanaian tutor teaching students inside a modern classroom"
                className="w-full h-full object-cover"
                fallbackTitle="Academic Aid Ghana Classroom"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#102B50]">
              Who We Are
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Many private examination candidates and young learners face avoidable confusion when preparing for WASSCE or BECE private examinations—whether selecting the right subjects, preparing for official biometric registration steps, finding structured revision tuition, or deciding what to study next.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Operating from Dunkwa-on-Offin with online support available across Ghana and for international candidates, Academic Aid Ghana brings examination guidance, core and elective tuition, and academic counselling together under one dependable organisation.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our tagline—<strong>{BUSINESS.tagline}</strong>—reflects our commitment to honest communication, respectful learner support, and thorough preparation without misleading promises.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9] border-y border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#102B50] mb-10">
            How We Serve Learners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin,
                title: 'Local Presence',
                text: 'Classroom-based tuition and in-person candidate support rooted in Dunkwa-on-Offin, Ghana.',
              },
              {
                icon: Globe,
                title: 'Nationwide & Online Reach',
                text: 'Live online tuition and remote guidance available to candidates across Ghana and internationally.',
              },
              {
                icon: GraduationCap,
                title: 'Examination Readiness',
                text: 'Structured revision, past-question walkthroughs, mock assessments, and syllabus-aligned instruction.',
              },
              {
                icon: ShieldCheck,
                title: 'Integrity & Transparency',
                text: 'We clearly distinguish our independent support role from official WAEC examination authority.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white border border-slate-200 rounded-xl p-6">
                <Icon className="w-6 h-6 text-[#174A7E] mb-4" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#102B50]">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Institutional Placeholder Notice */}
      <section className="py-16 bg-white">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F6F9] border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#102B50]">
              Leadership &amp; Tutor Qualifications
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Verified staff profiles, tutor academic qualifications, and official registration statistics are intentionally left unpopulated until supplied directly by Academic Aid Ghana. We never publish invented credentials or unverified pass rates.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="px-5 py-2.5 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth"
              >
                Apply Online
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 text-sm font-semibold text-[#102B50] border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-smooth"
              >
                Contact Our Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
