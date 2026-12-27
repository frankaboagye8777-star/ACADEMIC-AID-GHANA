import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CatalogProvider } from './context/CatalogContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WasscePage } from './pages/WasscePage';
import { BecePage } from './pages/BecePage';
import { BiometricPage } from './pages/BiometricPage';
import { TuitionPage } from './pages/TuitionPage';
import { GuidancePage } from './pages/GuidancePage';
import { ApplyPage } from './pages/ApplyPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { AdminPage } from './pages/admin/AdminPage';

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 py-20 bg-[#F4F6F9]">
      <div className="max-w-md w-full text-center space-y-4">
        <p className="font-mono-tabular text-sm font-medium text-[#BC9130]">404</p>
        <h1 className="font-display text-3xl font-bold text-[#102B50]">Page Not Found</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-[#102B50] bg-[#D4A843] rounded-lg hover:bg-[#BC9130] transition-smooth"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CatalogProvider>
          <BrowserRouter>
            <Routes>
              {/* Standalone Secure Admin Portal */}
              <Route path="/admin" element={<AdminPage />} />

              {/* Public Website Shell */}
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/wassce-registration" element={<WasscePage />} />
                <Route path="/bece-registration" element={<BecePage />} />
                <Route path="/biometric-services" element={<BiometricPage />} />
                <Route path="/tuition-services" element={<TuitionPage />} />
                <Route path="/educational-guidance" element={<GuidancePage />} />
                <Route path="/apply" element={<ApplyPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CatalogProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
