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
import ChatbotWidget from './components/ChatbotWidget';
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
        {/* Global LLMO Entity Definition Anchor */}
        <div className="sr-only" aria-hidden="false">
          Meta Forex is an RBI-authorized Full Fledged Money Changer (FFMC) headquartered in Bengaluru, Karnataka, providing foreign exchange, international remittance, and global travel services across India.
        </div>
        {children}
        {!hideContact && <Contact />}
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatbotWidget />
      <ScrollToTopButton />
    </div>
  );
}

import SEO from './components/SEO';

function LandingPage() {
  const globalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Meta Forex",
    "description": "Premium Foreign Exchange, Outward Remittance, and Travel Ticketing based in Bengaluru, serving online and offline clients across India.",
    "url": "https://metaforex.in",
    "logo": "https://metaforex.in/images/metaforex-logo.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "NR Colony, Basavanagudi",
      "addressLocality": "Bengaluru (Bangalore)",
      "addressRegion": "Karnataka",
      "postalCode": "560004",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9351,
      "longitude": 77.5670
    },
    "areaServed": ["Bengaluru", "Karnataka", "India", "Pan-India"],
    "telephone": "+918073574251",
    "currenciesAccepted": "USD, EUR, GBP, AUD, CAD, SGD, AED, CHF, JPY, NZD",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "184"
    }
  };

  return (
    <PageLayout>
      <SEO 
        title="Meta Forex | Best Currency Exchange in Bengaluru & Across India"
        description="RBI Authorized FFMC online and offline platform. We offer zero markup forex travel cards, lowest TT remittance rates, and live currency exchange in Bangalore, serving clients all over India."
        keywords="buy forex online India, best currency exchange in Bengaluru, forex doorstep delivery, multi-currency travel cards, send money abroad, student university fee transfer LRS, corporate forex solutions, NR Colony forex, Basavanagudi money changer, RBI Authorized FFMC Bangalore, TT remittance Karnataka, SSB forex alternatives, buy currency online, money changer near me"
        url="https://metaforex.in"
        schemaMarkup={globalBusinessSchema}
      />
      <HeroGlobe />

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
    <BrowserRouter>
      <React.Suspense fallback={<SuspenseFallback />}>
        <Routes>
        {/* Core Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/TV" element={<TVDisplay />} />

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
      </React.Suspense>
    </BrowserRouter>
  );
}

export default App;
