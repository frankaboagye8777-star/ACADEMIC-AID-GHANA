import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/constants';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B3B2E] text-slate-200 border-t border-[#146B54]/60">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm font-medium text-[#F59E0B] tracking-wide">
              {BUSINESS.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Supporting students, school leavers, and private examination candidates across Ghana and online with clear guidance and quality tuition.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/wassce-registration" className="hover:text-[#F59E0B] transition-smooth">
                  Private WASSCE Registration
                </Link>
              </li>
              <li>
                <Link to="/bece-registration" className="hover:text-[#F59E0B] transition-smooth">
                  Private BECE Registration
                </Link>
              </li>
              <li>
                <Link to="/biometric-services" className="hover:text-[#F59E0B] transition-smooth">
                  Biometric Registration Services
                </Link>
              </li>
              <li>
                <Link to="/tuition-services" className="hover:text-[#F59E0B] transition-smooth">
                  Tuition Services – All Subjects
                </Link>
              </li>
              <li>
                <Link to="/educational-guidance" className="hover:text-[#F59E0B] transition-smooth">
                  Educational Guidance Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#F59E0B] transition-smooth">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F59E0B] transition-smooth">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/apply" className="hover:text-[#F59E0B] transition-smooth">
                  Apply Online
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F59E0B] transition-smooth">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#F59E0B] transition-smooth">
                  Administrator Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <a href={BUSINESS.phoneHref} className="hover:text-white transition-smooth tabular-nums">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-smooth tabular-nums"
                >
                  WhatsApp: {BUSINESS.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Legal Row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col gap-4">
          <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
            Important Notice: Academic Aid Ghana is an independent educational support organisation offering registration guidance, tuition, and counselling. We are not WAEC and do not exercise independent examination registration authority. Candidates should verify all examination dates, approved fees, and eligibility requirements against current official WAEC publications.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
            <p>
              &copy; {year} {BUSINESS.titleCaseName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="hover:text-white transition-smooth">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-smooth">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
