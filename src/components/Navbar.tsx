import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS } from '../lib/constants';

const SERVICE_LINKS = [
  { to: '/wassce-registration', label: 'WASSCE Registration', desc: 'Private candidate guidance' },
  { to: '/bece-registration', label: 'BECE Registration', desc: 'Private BECE support' },
  { to: '/biometric-services', label: 'Biometric Services', desc: 'Assistance & scheduling' },
  { to: '/tuition-services', label: 'Tuition Services', desc: 'Physical & online classes' },
  { to: '/educational-guidance', label: 'Educational Guidance', desc: 'Academic counselling' },
];

const MOBILE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/wassce-registration', label: 'WASSCE Registration' },
  { to: '/bece-registration', label: 'BECE Registration' },
  { to: '/biometric-services', label: 'Biometric Services' },
  { to: '/tuition-services', label: 'Tuition Services' },
  { to: '/educational-guidance', label: 'Educational Guidance' },
  { to: '/apply', label: 'Apply Online' },
  { to: '/contact', label: 'Contact Us' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isServiceRoute = SERVICE_LINKS.some((l) => location.pathname === l.to);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-smooth py-1 border-b-2 ${
      isActive
        ? 'text-[#102B50] border-[#D4A843]'
        : 'text-slate-700 border-transparent hover:text-[#102B50] hover:border-slate-300'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-smooth border-b ${
        scrolled ? 'border-slate-200 shadow-xs' : 'border-slate-200/80'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link to="/" className="shrink-0 focus-visible:outline-2" aria-label="Academic Aid Ghana Home">
          <BrandLogo />
        </Link>

        {/* Zone 2: Clean 5-item Desktop Navigation (with Services dropdown revealing all 9 pages) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-smooth py-1 border-b-2 cursor-pointer ${
                isServiceRoute
                  ? 'text-[#102B50] border-[#D4A843]'
                  : 'text-slate-700 border-transparent hover:text-[#102B50] hover:border-slate-300'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-smooth ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-72 z-50"
              >
                <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={`block px-4 py-2.5 transition-smooth hover:bg-[#F4F6F9] ${
                        location.pathname === item.to ? 'bg-[#F4F6F9]' : ''
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[#102B50]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/apply" className={linkClass}>
            Apply Online
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Zone 3: Primary Gold Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/apply"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth whitespace-nowrap shrink-0"
          >
            Register Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#102B50] hover:bg-[#F4F6F9] transition-smooth cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {MOBILE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-smooth min-h-[44px] ${
                    isActive
                      ? 'bg-[#F4F6F9] text-[#102B50] font-semibold'
                      : 'text-slate-700 hover:bg-[#F4F6F9] hover:text-[#102B50]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-3 border-t border-slate-200 space-y-2.5 px-1">
              <Link
                to="/apply"
                className="flex items-center justify-center w-full py-3 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth"
              >
                Register Now
              </Link>
              <div className="flex items-center justify-between text-xs text-slate-600 px-2 pt-1">
                <a href={BUSINESS.phoneHref} className="font-medium hover:text-[#102B50] py-1">
                  Call {BUSINESS.phoneDisplay}
                </a>
                <Link to="/admin" className="font-medium text-[#174A7E] hover:underline py-1">
                  Admin Portal
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
