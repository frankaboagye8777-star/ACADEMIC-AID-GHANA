import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS,
  HOME_FAQS,
  IMAGES,
  TESTIMONIAL_PLACEHOLDERS,
  WHATSAPP_MESSAGES,
  WHY_CHOOSE_US,
} from '../lib/constants';
import { useCatalog } from '../context/CatalogContext';
import { MediaImage } from '../components/MediaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageMeta } from '../components/PageMeta';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select your preferred service',
    description: 'Choose from private WASSCE or BECE registration guidance, biometric support, tuition, or educational counselling.',
  },
  {
    step: '02',
    title: 'Complete the online form',
    description: 'Submit your enquiry or application online and receive a unique reference number immediately.',
  },
  {
    step: '03',
    title: 'Our team contacts you',
    description: 'An advisor calls or messages you on WhatsApp to confirm your needs, schedule, and official checklist.',
  },
  {
    step: '04',
    title: 'Receive guidance and support',
    description: 'Proceed with structured lessons, registration guidance, or personalised academic counselling.',
  },
];

export function HomePage() {
  const { services } = useCatalog();

  return (
    <>
      <PageMeta
        title="Academic Aid Ghana – WASSCE, BECE Registration & Tuition"
        description="Your trusted partner for private WASSCE and BECE registration guidance, biometric assistance, physical and online tuition, and educational counselling in Dunkwa-on-Offin, Ghana."
      />

      {/* Hero Section */}
      <section className="relative bg-[#102B50] text-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch py-14 sm:py-16 lg:py-20">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-[#D4A843] tracking-wide mb-4">
                {BUSINESS.tagline} <span aria-hidden="true" className="mx-1.5 text-white/40">·</span> Dunkwa-on-Offin, Ghana
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
                Make Your Academic Success a Reality!
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Your trusted partner for private WASSCE and BECE registration guidance, biometric registration assistance, quality tuition and educational counselling.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/apply"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth whitespace-nowrap"
                >
                  Register Now
                </Link>
                <Link
                  to="/tuition-services"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#174A7E] border border-white/20 rounded-lg hover:bg-[#1F5B99] transition-smooth whitespace-nowrap"
                >
                  Enrol for Tuition
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-smooth whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4A843]" aria-hidden="true" />
                  Chat With Us
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span>Physical &amp; Online Tuition</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="tabular-nums">Tel: {BUSINESS.phoneDisplay}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Independent Support Organisation</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden border border-white/15 shadow-2xl">
                <MediaImage
                  src={IMAGES.hero}
                  alt="Ghanaian students studying together in a bright academic library with textbooks and notebooks"
                  className="w-full h-full object-cover"
                  fallbackTitle="Academic Aid Ghana"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome / Introduction */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50] leading-tight">
                Welcome to Academic Aid Ghana
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-[15px] sm:text-base leading-relaxed max-w-2xl">
              <p>
                Academic Aid Ghana is an educational support organisation dedicated to assisting students, school leavers, and private examination candidates through examination registration guidance, biometric registration assistance, professional tuition services, and educational counselling.
              </p>
              <p>
                Based in Dunkwa-on-Offin and serving learners across Ghana and internationally online, we make structured academic support accessible, clear, and focused on steady learner progress.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174A7E] hover:text-[#102B50] transition-smooth"
                >
                  Read more about our organisation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services — Asymmetric Grid */}
      <section className="py-16 lg:py-24 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
              Our Academic Support Services
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Practical assistance from registration guidance and exam preparation through to subject tuition and future study planning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {services.map((service, index) => {
              const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <article
                  key={service.id}
                  className={`${spanClass} bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#174A7E]/50 transition-smooth group`}
                >
                  <div className={`${index < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'} overflow-hidden bg-slate-100`}>
                    <MediaImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-smooth"
                      fallbackTitle={service.title}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold text-[#102B50]">
                      <span className="font-mono-tabular text-sm font-medium text-[#BC9130] mr-2">
                        {service.number}.
                      </span>
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                      <Link
                        to={service.route}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B50] hover:text-[#174A7E] transition-smooth"
                      >
                        Learn More
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <Link
                        to={service.enquireRoute}
                        className="text-sm font-semibold text-[#BC9130] hover:text-[#102B50] transition-smooth"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
                Why Choose Academic Aid Ghana?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We focus on clear communication, honest guidance, and practical classroom and online instruction designed around each learner’s goals.
              </p>
              <div className="pt-2">
                <Link
                  to="/apply"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#102B50] rounded-lg hover:bg-[#174A7E] transition-smooth"
                >
                  Start an Application
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="border-t border-slate-200 pt-5">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4A843] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-semibold text-[#102B50]">{item.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-[#102B50] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              How It Works
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Four straightforward steps from your first enquiry to dedicated academic support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="border-t border-white/25 pt-5">
                <span className="font-mono-tabular text-sm font-medium text-[#D4A843]">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Testimonials Placeholder Section */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#102B50]">
                Student &amp; Parent Feedback
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Genuine testimonials and verified candidate experiences will be published here. No fabricated reviews or statistics are displayed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <figure
                key={item.slot}
                className="bg-white border border-dashed border-slate-300 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium text-slate-500">{item.slot}</span>
                  <blockquote className="mt-3 text-sm text-slate-600 leading-relaxed italic">
                    {item.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-[#102B50]">
                  {item.attribution}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102B50]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Clear answers regarding our registration guidance, tuition modes, and privacy practices.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#174A7E] text-white py-16 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Ready to Take the Next Step in Your Studies?
          </h2>
          <p className="mt-4 text-slate-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Submit an online application today or message our support desk on WhatsApp to discuss private examination guidance, tuition schedules, or academic counselling.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/apply"
              className="px-7 py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth"
            >
              Register Now
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 text-sm font-semibold text-white border border-white/40 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
