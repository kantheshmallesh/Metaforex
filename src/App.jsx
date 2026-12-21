import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
const HeroGlobe = React.lazy(() => import('./components/HeroGlobe'));
import Services from './components/Services';
import ServiceMarquee from './components/ServiceMarquee';
import AboutUs from './components/AboutUs';
import AeoFaq from './components/AeoFaq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
const ChatbotWidget = React.lazy(() => import('./components/ChatbotWidget'));
import GoogleReviews from './components/GoogleReviews';
import ScrollToTopButton from './components/ScrollToTopButton';

const TVDisplay = React.lazy(() => import('./pages/TVDisplay/TVDisplay'));
const PlaceholderPage = React.lazy(() => import('./pages/PlaceholderPage/PlaceholderPage'));
const AirTicketing = React.lazy(() => import('./pages/AirTicketing/AirTicketing'));
const ContactPage = React.lazy(() => import('./pages/ContactPage/ContactPage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage/AboutPage'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));

// Interactive Forex Hub
const ForexExchange = React.lazy(() => import('./pages/Forex/Exchange/ForexExchange'));
const ForexCards = React.lazy(() => import('./pages/Forex/Cards/ForexCards'));
const ForexRemittance = React.lazy(() => import('./pages/Forex/Remittance/ForexRemittance'));

// Interactive Travel Hub
const GlobalTours = React.lazy(() => import('./pages/Travel/Tours/GlobalTours'));
const TravelInsurance = React.lazy(() => import('./pages/Travel/Insurance/TravelInsurance'));

// Interactive Documentation Hub
const VisaAssistance = React.lazy(() => import('./pages/Travel/Visa/VisaAssistance'));
const PassportAssistance = React.lazy(() => import('./pages/Travel/Passport/PassportAssistance'));
const CertificateAttestation = React.lazy(() => import('./pages/Travel/Attestation/CertificateAttestation'));

// Main Services Hub
const AllServices = React.lazy(() => import('./pages/Services/AllServices'));

// Blog & Intelligence Hub
const BlogHub = React.lazy(() => import('./pages/Blog/BlogHub'));
const ArticleTemplate = React.lazy(() => import('./pages/Blog/ArticleTemplate'));

// Legal Documents
const Terms = React.lazy(() => import('./pages/Legal/Terms'));
const Privacy = React.lazy(() => import('./pages/Legal/Privacy'));
const RBIGuidelines = React.lazy(() => import('./pages/Legal/RBIGuidelines'));

function PageLayout({ children, hideContact = false }) {
  React.useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app-wrapper">
      <Navigation />
      <main>
        <React.Suspense fallback={<div role="status" style={{ padding: '8rem 2rem', textAlign: 'center', color: '#2dd4bf' }}>Loading...</div>}>
          {children}
        </React.Suspense>
        {!hideContact && <Contact />}
      </main>
      <Footer />
      <WhatsAppButton />
      <React.Suspense fallback={null}>
        <ChatbotWidget />
      </React.Suspense>
      <ScrollToTopButton />
    </div>
  );
}

import SEO from './components/SEO';

function LandingPage() {

  return (
    <PageLayout>
      <SEO 
        title="Currency Exchange in Basavanagudi, Bengaluru | Meta Forex"
        description="Buy and sell foreign currency, forex cards, student and family remittance, visa and travel services in Basavanagudi, Bengaluru. Check indicative rates and confirm your dealing rate on WhatsApp."
        url="https://metaforex.in"
      />
      <React.Suspense fallback={<div aria-hidden="true" style={{ minHeight: '70vh' }} />}>
        <HeroGlobe />
      </React.Suspense>

      <Services />
      <ServiceMarquee />
      <GoogleReviews />
      <AboutUs />

      <AeoFaq />
    </PageLayout>
  );
}

const SuspenseFallback = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#030816' }}>
    <div style={{ width: '50px', height: '50px', border: '3px solid rgba(45, 212, 191, 0.1)', borderTopColor: '#2dd4bf', borderRadius: '50%', animation: 'spin 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite' }}></div>
    <div style={{ color: '#2dd4bf', fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '0.1em', opacity: 0.8 }}>METAFOREX</div>
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
        {/* Core Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/TV" element={<React.Suspense fallback={<SuspenseFallback />}><TVDisplay /></React.Suspense>} />

        {/* Navigation Tabs */}
        <Route path="/about" element={<PageLayout><AboutPage /></PageLayout>} />
        <Route path="/contact" element={<PageLayout hideContact={true}><ContactPage /></PageLayout>} />

        {/* Forex Services */}
        <Route path="/forex/exchange" element={<PageLayout><ForexExchange /></PageLayout>} />
        <Route path="/forex/cards" element={<PageLayout><ForexCards /></PageLayout>} />
        <Route path="/forex/remittance" element={<PageLayout><ForexRemittance /></PageLayout>} />

        {/* Travel Services */}
        <Route path="/travel/air-ticketing" element={<PageLayout><AirTicketing /></PageLayout>} />
        <Route path="/travel/passport" element={<PageLayout><PassportAssistance /></PageLayout>} />
        <Route path="/travel/visa" element={<PageLayout><VisaAssistance /></PageLayout>} />
        <Route path="/travel/attestation" element={<PageLayout><CertificateAttestation /></PageLayout>} />

        {/* Dedicated Features */}
        <Route path="/travel/tours" element={<Navigate to="https://payanatrails.com/" replace />} />

        {/* Additional Service Cards */}
        <Route path="/services" element={<PageLayout><AllServices /></PageLayout>} />
        <Route path="/travel/insurance" element={<PageLayout><TravelInsurance /></PageLayout>} />

        {/* Intelligence Engine / Blog */}
        <Route path="/insights" element={<PageLayout><BlogHub /></PageLayout>} />
        <Route path="/insights/:slug" element={<PageLayout><ArticleTemplate /></PageLayout>} />

        {/* Footer Links */}
        <Route path="/terms" element={<PageLayout><Terms /></PageLayout>} />
        <Route path="/privacy" element={<PageLayout><Privacy /></PageLayout>} />
        <Route path="/rbi-guidelines" element={<PageLayout><RBIGuidelines /></PageLayout>} />

        {/* 404 Catch-All Route */}
        <Route path="*" element={<PageLayout hideContact={true}><NotFound /></PageLayout>} />

        </Routes>
    </BrowserRouter>
  );
}

export default App;
