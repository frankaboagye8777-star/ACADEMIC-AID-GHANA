import { BUSINESS } from '../lib/constants';
import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy – Academic Aid Ghana"
        description="Read how Academic Aid Ghana collects, protects, retains, and handles student and candidate information submitted through our website."
      />

      <section className="bg-[#0B3B2E] text-white py-12 lg:py-14">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: {new Date().getFullYear()} · {BUSINESS.titleCaseName}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">1. Information We Collect</h2>
            <p>
              We collect only the information necessary to respond to your enquiries, schedule guidance or assistance appointments, and coordinate tuition services. This may include your name, telephone or WhatsApp number, optional email address, general location, target examination category, preferred subjects, and any message you choose to provide.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">2. Sensitive Information We Do Not Collect Online</h2>
            <p>
              Academic Aid Ghana does not request or store fingerprint images, biometric templates, passwords, payment card numbers, or scans of national identity cards through our website forms. Please do not submit such sensitive information online.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">3. Protection of Minors’ Information</h2>
            <p>
              Where a student or private BECE/WASSCE candidate is under 18 years of age, we strongly encourage a parent or legal guardian to submit or supervise the application and provide a guardian contact name.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">4. Security &amp; Access Control</h2>
            <p>
              Applications, appointment requests, and contact messages are transmitted over encrypted HTTPS connections and stored in Cloud Firestore protected by strict database security rules. Public visitors cannot read, list, or modify any other candidate’s records. Access to submitted records is strictly restricted to authorized, verified Academic Aid Ghana administrators.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">5. Data Retention &amp; Deletion Requests</h2>
            <p>
              We retain enquiry and application records only for as long as reasonably required to deliver academic support and fulfill follow-up duties. Candidates, parents, or guardians may request access to, correction of, or deletion of their personal record by contacting us on <strong>{BUSINESS.phoneDisplay}</strong> or WhatsApp <strong>{BUSINESS.whatsappNumber}</strong>, quoting their application reference number.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#0B3B2E]">6. Contact Regarding Privacy</h2>
            <p>
              {BUSINESS.titleCaseName}<br />
              {BUSINESS.location}<br />
              Telephone: {BUSINESS.phoneDisplay} · WhatsApp: {BUSINESS.whatsappNumber}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
