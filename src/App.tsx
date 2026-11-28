import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingUI from './components/layout/FloatingUI';
import Assistant from './components/ai/Assistant';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import TreatmentsPage from './pages/TreatmentsPage';
import TreatmentDetailPage from './pages/TreatmentDetailPage';
import NewPatientsPage from './pages/NewPatientsPage';
import PricingPage from './pages/PricingPage';
import EmergencyPage from './pages/EmergencyPage';
import ReviewsPage from './pages/ReviewsPage';
import FAQsPage from './pages/FAQsPage';
import ContactPage from './pages/ContactPage';
import ComplaintsPage from './pages/ComplaintsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import CookiePolicyPage from './pages/CookiePolicyPage';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1" id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/treatments/:id" element={<TreatmentDetailPage />} />
          <Route path="/new-patients" element={<NewPatientsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/emergencies" element={<EmergencyPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center px-4">
                <div className="text-7xl mb-4">🦷</div>
                <h1 className="text-4xl font-bold text-navy-800 mb-3">Page Not Found</h1>
                <p className="text-slate-dark mb-6">Sorry, we could not find that page.</p>
                <a href="/" className="btn-navy text-sm">Back to Home</a>
              </div>
            </div>
          } />
        </Routes>
      </div>
      <Footer />
      <FloatingUI />
      <Assistant />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollReset />
      <Layout />
    </BrowserRouter>
  );
}
