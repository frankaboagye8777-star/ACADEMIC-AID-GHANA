import { BUSINESS } from '../lib/constants';
import { PageMeta } from '../components/PageMeta';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions – Academic Aid Ghana"
        description="Website terms and conditions for Academic Aid Ghana, including our independent WAEC support disclaimer and enquiry guidelines."
      />

      <section className="bg-[#0B3B2E] text-white py-12 lg:py-14">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: {new Date().getFullYear()} · {BUSINESS.titleCaseName}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">1. Independent Support Organisation</h2>
            <p>
              {BUSINESS.titleCaseName} is an independent educational support organisation providing examination registration guidance, biometric procedure assistance, tuition, and academic counselling. We are not the West African Examinations Council (WAEC) and do not issue official index numbers, examination results, or independent registration authority.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">2. Verification of Official Examination Details</h2>
            <p>
              All examination entry requirements, subject eligibility rules, registration closing dates, biometric instructions, and approved fees must be verified against current official WAEC publications before making payments or final decisions.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">3. Submitting Applications &amp; Enquiries</h2>
            <p>
              By submitting an online application, appointment request, or contact message, you confirm that the contact information provided is accurate and that you are authorised to submit it (with parent or guardian consent where the candidate is a minor). Submitting an online form records an enquiry or request—it does not constitute official examination registration or guaranteed placement until confirmed directly by our team.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">4. Acceptable Use</h2>
            <p>
              Users agree not to submit false, abusive, malicious, or sensitive data (such as passwords or ID document scans) through our website forms, and not to attempt unauthorized access to the administrator portal or database.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">5. Changes &amp; Contact</h2>
            <p>
              We may update these terms as our services evolve. For questions regarding these terms, contact {BUSINESS.titleCaseName} at {BUSINESS.location}, telephone <strong>{BUSINESS.phoneDisplay}</strong>, or WhatsApp <strong>{BUSINESS.whatsappNumber}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
