import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Stamp, Clock, CheckCircle2, Search, FileText, Briefcase, Camera, X, Loader2 } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './VisaAssistance.css';

const VISA_DATA = {
    // North America & Europe (High Complexity)
    'US': { name: 'United States', keywords: ['usa', 'america', 'new york', 'los angeles'], type: 'B1/B2 Tourist/Business', time: '12-14 Months', fee: '$185', docs: ['DS-160 Form', 'Valid Passport (6+ Months)', '2x2 Photo', 'Bank Statements (6 Months)', 'Ties to Home Country Proof'] },
    'CA': { name: 'Canada', keywords: ['canada', 'toronto', 'vancouver'], type: 'Temporary Resident Visa', time: '4-6 Weeks', fee: '100 CAD', docs: ['IMM 5257 Form', 'Passport', 'Digital Photo', 'Proof of Financial Support', 'Travel History (10 Years)'] },
    'UK': { name: 'United Kingdom', keywords: ['uk', 'england', 'britain', 'london'], type: 'Standard Visitor Visa', time: '3-4 Weeks', fee: '£115', docs: ['Online Application Form', 'Valid Passport', 'Accommodation Proof', 'Financial Evidence (6 Months)', 'Employment Letter'] },
    'EU': { name: 'Schengen Area', keywords: ['europe', 'france', 'germany', 'italy', 'spain', 'paris', 'rome'], type: 'Short Stay (Type C)', time: '15-20 Days', fee: '€80', docs: ['Schengen Form', 'Passport (10yr validity rule)', 'Travel Medical Insurance (€30K)', 'Flight Itinerary', 'Hotel Bookings'] },

    // Middle East & Africa (E-Visas & Fast Track)
    'AE': { name: 'United Arab Emirates', keywords: ['uae', 'dubai', 'abu dhabi', 'dxb'], type: 'Tourist Visa (E-Visa)', time: '3-5 Working Days', fee: '350 AED', docs: ['Passport Scan (Color)', 'Passport Size Photo (White BG)', 'Confirmed Flight Ticket', 'National ID'] },
    'SA': { name: 'Saudi Arabia', keywords: ['saudi', 'riyadh', 'jeddah'], type: 'Tourist E-Visa', time: '24-48 Hours', fee: '300 SAR', docs: ['Passport Copy', 'Digital Photograph', 'Accommodation Details', 'Medical Insurance (Included in Fee)'] },
    'QA': { name: 'Qatar', keywords: ['qatar', 'doha'], type: 'Hayya Tourist Visa', time: '2-3 Working Days', fee: '100 QAR', docs: ['Passport Scan', 'Hotel Booking (Discover Qatar)', 'Return Flight Ticket'] },
    'BH': { name: 'Bahrain', keywords: ['bahrain', 'manama'], type: 'Tourist E-Visa', time: '3-5 Working Days', fee: '29 BHD', docs: ['Passport Copy', 'Bank Statement', 'Return Flight Ticket'] },
    'OM': { name: 'Oman', keywords: ['oman', 'muscat'], type: 'Unsponsored Tourist Visa', time: '2-4 Working Days', fee: '20 OMR', docs: ['Passport Scan', 'Photograph', 'Hotel Reservation'] },
    'ZA': { name: 'South Africa', keywords: ['south africa', 'cape town', 'johannesburg'], type: 'Tourist Visa', time: '3-4 Weeks', fee: '4,000 INR', docs: ['Form DHA-84', 'Passport', 'No Objection Certificate', 'Bank Statements (3 Months)', 'Flight Itinerary'] },
    'EG': { name: 'Egypt', keywords: ['egypt', 'cairo'], type: 'Tourist E-Visa', time: '5-7 Working Days', fee: '$25', docs: ['Passport Copy', 'Tour Itinerary', 'Return Flight'] },
    'KE': { name: 'Kenya', keywords: ['kenya', 'nairobi'], type: 'Electronic Travel Authorization (eTA)', time: '3 Working Days', fee: '$30', docs: ['Passport Scan', 'Selfie/Photo', 'Accommodation Booking'] },

    // Asia Pacific (E-Visas & VOA)
    'SG': { name: 'Singapore', keywords: ['sin', 'changi'], type: 'Tourist E-Visa', time: '3-5 Working Days', fee: '30 SGD', docs: ['Form 14A', 'Passport Copy', 'Recent Photo (Matte Finish)', 'Cover Letter', 'V39A (If Invitee)'] },
    'MY': { name: 'Malaysia', keywords: ['malaysia', 'kuala lumpur', 'kl'], type: 'Malaysia Digital Arrival Card (MDAC)', time: 'Immediate (Visa Free for Indians)', fee: 'Free', docs: ['Passport', 'MDAC Registration (3 days prior)', 'Confirmed Return Ticket'] },
    'TH': { name: 'Thailand', keywords: ['thailand', 'bangkok', 'phuket'], type: 'Visa Exemption / VOA', time: 'On Arrival', fee: 'Free (Temporary)', docs: ['Passport', 'Boarding Pass', 'Hotel Booking', 'Show Money (10,000 THB)'] },
    'ID': { name: 'Indonesia', keywords: ['indonesia', 'bali', 'jakarta'], type: 'e-VOA (B1)', time: '1-2 Working Days', fee: '500,000 IDR', docs: ['Passport Bio Page', 'Digital Photo', 'Return Flight Ticket'] },
    'VN': { name: 'Vietnam', keywords: ['vietnam', 'hanoi', 'ho chi minh'], type: 'E-Visa', time: '3-5 Working Days', fee: '$25', docs: ['Passport Data Page Scan', 'Portrait Photo (No glasses)'] },
    'JP': { name: 'Japan', keywords: ['japan', 'tokyo', 'osaka'], type: 'Short-Term Tourist (E-Visa)', time: '5-7 Working Days', fee: '500 INR', docs: ['Visa Application Form', 'Passport', 'ITR (3 Years)', 'Bank Statements (6 Months)', 'Day-wise Itinerary'] },
    'KR': { name: 'South Korea', keywords: ['korea', 'seoul'], type: 'C-3-9 Tourist Visa', time: '10-14 Working Days', fee: '3,200 INR', docs: ['Application Form', 'Passport', 'Cover Letter', 'ITR (1 Year)', 'Bank Statement (6 Months)'] },
    'CN': { name: 'China', keywords: ['china', 'beijing', 'shanghai'], type: 'L Tourist Visa', time: '4-5 Working Days', fee: '3,900 INR', docs: ['Visa Application Form', 'Passport', 'Round Trip Tickets', 'Hotel Reservation', 'Day-wise Itinerary'] },
    'HK': { name: 'Hong Kong', keywords: ['hong kong', 'hk'], type: 'Pre-Arrival Registration (PAR)', time: 'Immediate', fee: 'Free', docs: ['Online PAR Form', 'Valid Passport (6+ Months)', 'Printout of Approved PAR'] },
    'AU': { name: 'Australia', keywords: ['australia', 'sydney', 'melbourne'], type: 'Visitor Visa (Subclass 600)', time: '15-20 Days', fee: '190 AUD', docs: ['Passport', 'Financial Proof', 'Employment Letter', 'Tax Returns', 'Travel Itinerary'] },
    'NZ': { name: 'New Zealand', keywords: ['new zealand', 'auckland'], type: 'Visitor Visa', time: '20-30 Days', fee: '246 NZD', docs: ['Online Form', 'Passport', 'Funds Proof (1000 NZD/month)', 'Good Character Proof'] },

    // South America & Beyond
    'BR': { name: 'Brazil', keywords: ['brazil', 'sao paulo', 'rio'], type: 'Tourist Visa (VITUR)', time: '10-15 Working Days', fee: '6,400 INR', docs: ['Online Form Receipt', 'Passport', 'Photo', 'Bank Statements', 'Flight/Hotel Proof'] },
    'AR': { name: 'Argentina', keywords: ['argentina', 'buenos aires'], type: 'AVE (Electronic Travel Authorization)', time: '10-20 Working Days', fee: '$200', docs: ['Valid US B1/B2 or Schengen Visa Required', 'Passport Scans', 'Flight Itinerary'] }
};

const VisaAssistance = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Booking modal states
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const filteredCountries = Object.entries(VISA_DATA).filter(([, data]) => {
        const matchName = data.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchKeyword = data.keywords.some(kw => kw.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchName || matchKeyword;
    });

    const [visaForm, setVisaForm] = useState({ name: '', email: '', phone: '' });

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: `New Visa Consultation Request - ${VISA_DATA[selectedCountry]?.name}`,
                    from_name: visaForm.name,
                    email: visaForm.email,
                    message: `Visa Assistance Details:\n\nDestination: ${VISA_DATA[selectedCountry]?.name}\nName: ${visaForm.name}\nPhone: ${visaForm.phone}\nEmail: ${visaForm.email}`
                })
            });

            const result = await response.json().catch(() => ({}));
            if (response.ok && result.success) {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    setShowModal(false);
                    setIsSuccess(false);
                    setVisaForm({ name: '', email: '', phone: '' });
                }, 3500);
            } else {
                console.error("Form submission failed");
                setIsSubmitting(false);
                alert('Could not send. Please WhatsApp +91 98453 57630 or call us. Your details are still on this form.');
            }
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
            alert('Could not send. Please WhatsApp +91 98453 57630 or call us. Your details are still on this form.');
        }
    };

    const handleSelect = (code) => {
        setSelectedCountry(code);
        setSearchTerm(VISA_DATA[code].name);
    };

    const visaSchema = [
        {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Global Visa Assistance Services in Bengaluru & India",
            "description": "Expert visa consulting for US B1/B2, Schengen, UK, and UAE tourists. We offer complete documentation audits and interview prep locally and online.",
            "url": "https://metaforex.in/travel/visas",
            "provider": {
                "@type": "LocalBusiness",
                "name": "Meta Forex"
            }
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "How long is the wait time for a US B1/B2 Visa interview in India?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Wait times at the Chennai, Mumbai, or Delhi consulates can exceed 300 days. Appointment availability changes often. Check the official portal for current slots and prepare documents in advance."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Can I get a Schengen Visa fast track appointment in Bengaluru?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. Our VFS priority channels help secure express Schengen appointments for France, Germany, and Switzerland directly from the Bangalore VFS center."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page va-visa-assistance-page">
            <SEO
                title="Visa Assistance | US, UK and Schengen Visa in Bengaluru"
                description="Visa document checks, interview preparation and eVisa assistance in Bengaluru. Approval is decided by the consulate."
                url="https://metaforex.in/travel/visa"
                schemaMarkup={visaSchema}
            />
            <section className="service-hero va-visa-hero">
                <div className="va-visa-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content va-visa-hero-layout">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <Stamp size={16} /> Global Visa Processing
                        </div>
                        <h1 className="service-title">
                            Borders, <br /> <span className="text-gradient">Unlocked.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex provides <strong>visa consultation in Bengaluru</strong> for tourist, business and transit visas for destinations including the <strong>USA, UK, Schengen Area, UAE and Singapore</strong>. Services include DS-160 guidance, document checks, mock interview practice and eVisa assistance. Approval is decided by the consulate.
                        </p>

                        <div className="service-trust-indicators">

                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>Document-Led Preparation</span>
                            </div>
                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>Dedicated Case Officer</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Widget - Requirements Drawer */}
                    <motion.div
                        className="va-interactive-visa-wrapper"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="va-visa-drawer-container glass-panel">

                            <div className="va-visa-search-header">
                                <h3>Visa Requirements Engine</h3>
                                <p>Search your destination to pull current consular requirements.</p>

                                <div className="va-visa-search-box">
                                    <Search size={20} className="va-search-icon" />
                                    <input aria-label="e.g. United States, Schengen..."
                                        type="text"
                                        placeholder="e.g. United States, Schengen..."
                                        value={searchTerm}
                                        onFocus={() => setIsDropdownOpen(true)}
                                        onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setIsDropdownOpen(true);
                                            if (e.target.value === '') setSelectedCountry(null);
                                        }}
                                    />
                                    {isDropdownOpen && filteredCountries.length > 0 && (
                                        <div className="va-search-dropdown">
                                            {filteredCountries.map(([code, data]) => (
                                                <div
                                                    key={code}
                                                    className="va-dropdown-item"
                                                    onClick={() => {
                                                        handleSelect(code);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                >
                                                    <MapPin size={16} /> {data.name}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Dynamic Drawer Transition */}
                            <AnimatePresence mode="wait">
                                {selectedCountry ? (
                                    <motion.div
                                        key="drawer-open"
                                        className="va-visa-drawer-content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: "easeInOut" }}
                                    >
                                        <div className="va-drawer-stats">
                                            <div className="va-stat-block">
                                                <div className="va-stat-label">Visa Type</div>
                                                <div className="va-stat-value">
                                                    <span className="va-metric-span text-accent">{VISA_DATA[selectedCountry].type}</span>
                                                </div>
                                            </div>
                                            <div className="va-stat-block">
                                                <div className="va-stat-label">Processing Time</div>
                                                <div className="va-stat-value">
                                                    <span className="va-metric-span">{VISA_DATA[selectedCountry].time}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="va-drawer-docs">
                                            <h4>Document Checklist</h4>
                                            <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Processing times, fees and documents change. Confirm current requirements with the consulate before applying.</p>
                                            <ul>
                                                {VISA_DATA[selectedCountry].docs.map((doc, i) => (
                                                    <motion.li
                                                        key={i}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: 0.1 * i }}
                                                    >
                                                        <FileText size={16} className="va-doc-icon" /> {doc}
                                                    </motion.li>
                                                ))}
                                            </ul>
                                        </div>

                                        <button
                                            className="btn-primary w-100 va-visa-apply-btn"
                                            onClick={() => setShowModal(true)}
                                        >
                                            Start {VISA_DATA[selectedCountry].name} Application
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="drawer-closed"
                                        className="va-visa-drawer-empty"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <MapPin size={48} className="va-empty-icon" />
                                        <p>Select a destination to see a document checklist. Confirm current requirements with the consulate.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </div>
                    </motion.div>
                </div>

                {/* Visa Application Modal */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div
                            className="va-visa-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="va-visa-modal-content glass-panel"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                            >
                                <button className="va-modal-close-btn" onClick={() => setShowModal(false)} aria-label="Close modal">
                                    <X size={24} />
                                </button>

                                {!isSuccess ? (
                                    <>
                                        <h3>Request a Visa Consultation</h3>
                                        <p className="va-modal-subtitle">We will assign a visa consultant to your case.</p>

                                        <form onSubmit={handleBookingSubmit} className="va-visa-booking-form">
                                            <div className="va-form-group">
                                                <label>Target Destination</label>
                                                <input
                                                    type="text"
                                                    disabled
                                                    value={VISA_DATA[selectedCountry]?.name || ''}
                                                />
                                            </div>
                                            <div className="va-form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={visaForm.name}
                                                    onChange={(e) => setVisaForm({...visaForm, name: e.target.value})}
                                                    placeholder="As per Passport"
                                                />
                                            </div>
                                            <div className="va-form-group">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={visaForm.phone}
                                                    onChange={(e) => setVisaForm({...visaForm, phone: e.target.value})}
                                                    placeholder="+91"
                                                />
                                            </div>
                                            <div className="va-form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={visaForm.email}
                                                    onChange={(e) => setVisaForm({...visaForm, email: e.target.value})}
                                                    placeholder="name@example.com"
                                                />
                                            </div>

                                            <button type="submit" className="btn-primary va-block-btn" disabled={isSubmitting}>
                                                {isSubmitting ? <><Loader2 size={18} className="va-spin-icon" /> Submitting...</> : 'Connect to Consultant'}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="va-modal-success-state">
                                        <CheckCircle2 color="#10b981" size={64} style={{ marginBottom: '1rem' }} />
                                        <h3>Response Received!</h3>
                                        <p>Your details for the {VISA_DATA[selectedCountry]?.name} visa have been securely forwarded. A Meta Forex consultant will connect with you shortly.</p>
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Service Expertise Section */}
            <section className="va-visa-expertise-section">
                <div className="container">
                    <motion.div
                        className="va-expertise-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Why Choose <span className="text-gradient">Meta Forex</span></h2>
                        <p>We help you prepare a complete document set and understand current consulate requirements and timelines.</p>
                    </motion.div>

                    <div className="va-expertise-grid">
                        <motion.div
                            className="va-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="va-expertise-icon-wrapper">
                                <Briefcase size={24} className="va-expertise-icon" />
                            </div>
                            <h3>US Visa Consultant in Bengaluru</h3>
                            <p>For B1/B2, <strong>Schengen visa</strong>, and other strict <strong>international travel documents</strong>, we can run mock interview practice so you can prepare your answers and documents.</p>
                        </motion.div>

                        <motion.div
                            className="va-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="va-expertise-icon-wrapper">
                                <FileText size={24} className="va-expertise-icon" />
                            </div>
                            <h3>Immigration Document Auditing</h3>
                            <p>We audit tax filings, ties-to-home-country proofs, and sponsor invitation letters down to the finest detail before submission to reduce avoidable document errors.</p>
                        </motion.div>

                        <motion.div
                            className="va-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="va-expertise-icon-wrapper">
                                <Clock size={24} className="va-expertise-icon" />
                            </div>
                            <h3>Processing Timelines</h3>
                            <p>Processing times vary by consulate, visa type and season. We confirm current requirements and expected timelines before you apply.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <section className="silk-road-linking" style={{ padding: '4rem 0', textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Traveling soon? Ensure you have the essentials covered.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/forex/cards" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Get a Forex Card</Link>
                    <Link to="/travel/insurance" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Buy Travel Insurance</Link>
                </div>
            </div>
        </section>

        <AeoFaqSection
            title="Visa Assistance: Frequently Asked Questions"
            faqs={[
                {
                    question: "How long is the wait time for a US B1/B2 visa interview in India?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>300-500+ Days:</strong> Current standard wait time at Chennai, Mumbai, and Hyderabad US consulates for B1/B2 slots.</li>
                            <li><strong>Delhi Consulate:</strong> Marginally faster processing corridor available occasionally.</li>
                            <li><strong>Expedited Slot Monitoring:</strong> Meta Forex actively monitors the portal to secure canceled earlier interview slots for priority clients.</li>
                        </ul>
                    )
                },
                {
                    question: "How much bank balance is required for a Schengen visa from India?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Daily Requirement:</strong> Minimum liquid bank balance of €65–€100 per day of intended Schengen stay.</li>
                            <li><strong>Documentation:</strong> 6 months of originally stamped bank statements and 3 years of Income Tax Returns (ITR).</li>
                            <li><strong>10-Day Trip Calculation:</strong> Approximately ₹60,000–₹90,000 in accessible balance recommended for a standard 10-day tourism itinerary.</li>
                        </ul>
                    )
                },
                {
                    question: "Can Indians get a UAE Dubai visa on arrival?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Visa On Arrival Eligibility:</strong> Only for Indian passport holders possessing a valid US, UK, or Schengen visa (14-30 day stay limit).</li>
                            <li><strong>Standard E-Visa:</strong> Required for regular Indian tourists without major western visas beforehand.</li>
                            <li><strong>Processing Timeline:</strong> UAE e-Visa takes 3-5 working days costing approximately AED 300-350 for a 30-day single entry permit.</li>
                        </ul>
                    )
                },
                {
                    question: "What is DS-160 and who needs to fill it for a US visa?",
                    answer: "DS-160 is the Online Nonimmigrant Visa Application form mandatory for all US B1/B2 tourist and business visa applicants. It must be completed accurately on the US State Department's Consular Electronic Application Center website. Meta Forex's visa consultants provide complete DS-160 form-filling assistance, document preparation, and mock consular interview coaching."
                },
                {
                    question: "Can Indians travel to Japan without a visa?",
                    answer: "No. Indian citizens require a Japan Tourist Visa (Temporary Visitor) in advance, there is no Visa on Arrival for Indians in Japan. The visa is processed via VFS Global and takes 5–7 working days. Meta Forex handles Japan visa applications from Bengaluru including document audit, VFS submission, and Japanese Yen procurement."
                }
            ]}
        />
        </>
    );
};

export default VisaAssistance;
