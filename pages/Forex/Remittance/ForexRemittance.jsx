import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Banknote, ShieldCheck, Clock, MapPin, X, User, Mail, Phone } from 'lucide-react';
import Globe from 'react-globe.gl';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './ForexRemittance.css';

const COUNTRIES = [
    { id: 'in', name: 'India (INR)', lat: 20.59, lng: 78.96, speed: 'Network Core', limit: 'LRS Limit' },
    { id: 'us', name: 'United States (USD)', lat: 37.09, lng: -95.71, speed: 'Next Day', limit: '$250K/Yr' },
    { id: 'uk', name: 'United Kingdom (GBP)', lat: 51.5, lng: -0.12, speed: 'Same Day', limit: '£250K/Yr Eqv.' },
    { id: 'eu', name: 'Europe (EUR)', lat: 50.85, lng: 4.35, speed: '24 - 48 Hrs', limit: '€250K/Yr Eqv.' },
    { id: 'ae', name: 'UAE (AED)', lat: 23.42, lng: 53.84, speed: 'Same Day', limit: 'AED 900K/Yr Eqv.' },
    { id: 'au', name: 'Australia (AUD)', lat: -25.27, lng: 133.77, speed: '24 - 48 Hrs', limit: 'A$ 350K/Yr Eqv.' },
    { id: 'sg', name: 'Singapore (SGD)', lat: 1.35, lng: 103.81, speed: 'Same Day', limit: 'S$ 300K/Yr Eqv.' },
    { id: 'ca', name: 'Canada (CAD)', lat: 56.13, lng: -106.34, speed: 'Next Day', limit: 'C$ 330K/Yr Eqv.' }
];

const ForexRemittance = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [sourceRoute, setSourceRoute] = useState(COUNTRIES[0]); // India origin by default
    const [activeRoute, setActiveRoute] = useState(COUNTRIES[1]); // USA destination by default
    const [isSimulating, setIsSimulating] = useState(false);
    const [arcData, setArcData] = useState([]);

    // Iteration 68: Procurement Modal Hooks
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    // Iteration 102: ResizeObserver Map Bounds
    const globeRef = useRef();
    const mapWrapperRef = useRef(null);
    const [globeDim, setGlobeDim] = useState({ width: 400, height: 250 });

    useEffect(() => {
        if (!mapWrapperRef.current) return;
        const observer = new ResizeObserver((entries) => {
            if (entries[0]) {
                const { width, height } = entries[0].contentRect;
                if (width && height) {
                    setGlobeDim({ width, height });
                }
            }
        });
        observer.observe(mapWrapperRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (globeRef.current) {
            globeRef.current.controls().autoRotate = true;
            globeRef.current.controls().autoRotateSpeed = 2; // Spin faster than Home Page for action
            globeRef.current.controls().enableZoom = false; // Disable scroll zoom locking the page
        }
    }, []);

    const handleSimulate = () => {
        if (isSimulating || sourceRoute.id === activeRoute.id) return;
        setIsSimulating(true);

        // Instantly Halt Orbit
        if (globeRef.current) {
            globeRef.current.controls().autoRotate = false;
        }

        // Calculate direct geographic mathematical midpoint
        // Simple mean average is sufficient for viewport snapping on WebGL scales
        const midLat = (sourceRoute.lat + activeRoute.lat) / 2;
        let midLng = (sourceRoute.lng + activeRoute.lng) / 2;

        // Account for Anti-Meridian crossing (e.g., USA to Asia) to prevent snapping the wrong way
        if (Math.abs(sourceRoute.lng - activeRoute.lng) > 180) {
            midLng += 180;
            if (midLng > 180) midLng -= 360;
        }

        // Pan Camera over 1 second to directly frame the geographical center of the arc with a higher altitude for scope
        if (globeRef.current) {
            globeRef.current.pointOfView({ lat: midLat, lng: midLng, altitude: 2.2 }, 1000);
        }

        // Generate 3D arc from source to destination
        const newArc = {
            startLat: sourceRoute.lat,
            startLng: sourceRoute.lng,
            endLat: activeRoute.lat,
            endLng: activeRoute.lng,
            color: ['rgba(16, 185, 129, 0.8)', 'rgba(16, 185, 129, 1)'] // Extreme neon saturation across length
        };

        // Instant render! Drops a solid unblinking green geodesic tube locked directly to the Earth crust immediately
        setArcData([newArc]);

        // 10 Second Simulation Hold (1s Pan + 9s Hold)
        setTimeout(() => {
            setIsSimulating(false);
            setArcData([]);
            // Release the Earth back into orbit
            if (globeRef.current) {
                globeRef.current.controls().autoRotate = true;
            }
            // Fire Feedback Message
            setShowSuccessMessage(true);
        }, 10000);
    };

    const handleTransferSubmit = async (e) => {
        e.preventDefault();

        // Validation Check (Identical to Forex Cards)
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const phone = formData.get('phone');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+?[\d\s-]{10,}$/;

        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (!phoneRegex.test(phone)) {
            alert('Please enter a valid phone number (min 10 digits).');
            return;
        }

        setIsSubmitting(true);
        const name = formData.get('name');
        const amount = formData.get('amount');

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: `New Outward Remittance to ${activeRoute.name}`,
                    from_name: name,
                    email: email,
                    message: `Remittance Request Details:\n\nDestination: ${activeRoute.name}\nAmount: ${amount} ${activeRoute.id.toUpperCase()}\n\nContact Identity:\nName: ${name}\nPhone: ${phone}\nEmail: ${email}`
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                setIsModalOpen(false); // Close Modal immediately
                setShowSuccessMessage(false); // Reset feedback
                handleSimulate(); // Trigger the 10s Arc Routing Engine
            } else {
                console.error("Form submission failed");
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    const handleSourceChange = (e) => {
        const selectedId = String(e.target.value);
        const selected = COUNTRIES.find(d => d.id === selectedId);
        if (!selected) return;

        setSourceRoute(selected);

        // Prevent origin and destination from being the same country
        if (activeRoute.id === selected.id) {
            const alternative = COUNTRIES.find(d => d.id !== selected.id);
            setActiveRoute(alternative);
        }
    };

    const handleDestinationChange = (e) => {
        const selectedId = String(e.target.value);
        const selected = COUNTRIES.find(d => d.id === selectedId);
        if (!selected) return;

        setActiveRoute(selected);

        // Prevent origin and destination from being the same country
        if (sourceRoute.id === selected.id) {
            const alternative = COUNTRIES.find(d => d.id !== selected.id);
            setSourceRoute(alternative);
        }
    };

    const remitSchema = [
        {
            "@context": "https://schema.org",
            "@type": "FinancialService",
            "name": "International Money Transfer & Outward Remittance",
            "description": "Send money abroad safely from India under the Liberalised Remittance Scheme (LRS). Lowest bank transfer rates for student fees, family maintenance, and medical expenses.",
            "provider": {
                "@type": "LocalBusiness",
                "name": "Meta Forex"
            },
            "areaServed": {
                "@type": "Country",
                "name": "India"
            }
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "What is the LRS Limit for sending money from India?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Under the RBI Liberalised Remittance Scheme (LRS), resident Indians can send up to $250,000 USD per financial year for education, medical, or family maintenance."
                    }
                },
                {
                    "@type": "Question",
                    "name": "How long does a student university fee remittance take?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Meta Forex processes A2 student university fee transfers within 24-48 hours via SWIFT, ensuring your university abroad receives the exact amount without intermediary bank deduction surprises."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page forex-remit-page">
            <SEO
                title="International Outward Remittance | Wire Transfers from India"
                description="Send money abroad safely from Bengaluru or anywhere in India. Meta Forex offers the lowest TT remittance rates for university fees in USA, UK, Canada, and Australia."
                keywords="best outward remittance Bengaluru near me, send money abroad Bangalore, student university fee transfer LRS, wire transfer USA, Telegraphic Transfer Indiranagar, SWIFT transfer Koramangala, BookMyForex wire transfer alternative, ICICI outward remittance Bangalore, remittance for family maintenance Jayanagar, lowest TT rates India"
                url="https://metaforex.in/forex/remittance"
                schemaMarkup={remitSchema}
            />
            <section className="service-hero remit-hero">
                <div className="remit-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content remit-hero-layout">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <Send size={16} /> A2 Outward Remittances
                        </div>
                        <h1 className="service-title">
                            Send Money <br /> <span className="text-gradient">Across the World.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex executes secure <strong>outward remittance from India</strong> under the RBI Liberalised Remittance Scheme (LRS). Resident Indians can transfer up to <strong>$250,000 USD per financial year</strong> via our <strong>SWIFT Telegraphic Transfer (TT)</strong> network. We guarantee 24-48 hour clearance times for A2 Student University Fees and Family Maintenance globally.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <Clock size={20} className="trust-icon" />
                                <span>24-48 Hr Clearances</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Map Widget */}
                    <motion.div
                        className="interactive-map-wrapper"
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <div className="remit-map-container glass-panel">
                            <div className="map-header" style={{ marginBottom: '1rem' }}>
                                <h3>Live Route Simulation</h3>
                                {isSimulating ? (
                                    <span className="status-badge transmitting">Transmitting Funds via SWIFT...</span>
                                ) : (
                                    <span className="status-badge ready">Ready for Route Test</span>
                                )}
                            </div>

                            {/* Dropdown Selectors */}
                            <div className="swift-controls">
                                <div className="swift-select-group">
                                    <label>Source Hub</label>
                                    <select
                                        className="swift-select"
                                        value={sourceRoute.id}
                                        onChange={handleSourceChange}
                                        disabled={isSimulating}
                                    >
                                        {COUNTRIES.map(country => (
                                            <option key={`src-${country.id}`} value={country.id}>{country.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="swift-select-group">
                                    <label>SWIFT Destination</label>
                                    <select
                                        className="swift-select"
                                        value={activeRoute.id}
                                        onChange={handleDestinationChange}
                                        disabled={isSimulating}
                                    >
                                        {COUNTRIES.map(country => (
                                            <option key={`dst-${country.id}`} value={country.id}>{country.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Transparent container to hold the ThreeJS Canvas */}
                            <div className="map-visualizer flex-center" ref={mapWrapperRef} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none' }}>
                                <Globe
                                    ref={globeRef}
                                    height={globeDim.height}
                                    width={globeDim.width} // Responsive Dynamic Dimensions via Hook
                                    globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                                    backgroundColor="rgba(0,0,0,0)" // Crucial: Transparent so the grid/stars behind show through
                                    arcsData={arcData}
                                    arcColor={(d) => d.color} // CRITICAL FIX: Functional assignment required by engine
                                    arcStroke={1.8} // TITAN Geo-Tube thickness upgrade
                                    arcAltitudeAutoScale={0.45} // Push higher off crust for visibility
                                />
                            </div>

                            <div className="map-footer" style={{ marginTop: '1rem' }}>
                                <div className="transfer-metrics">
                                    <div className="metric"><span>Limits Under LRS</span><br />{activeRoute.limit}</div>
                                    <div className="metric"><span>Clearance Speed</span><br />{activeRoute.speed}</div>
                                </div>
                                <button
                                    className="btn-primary"
                                    onClick={() => setIsModalOpen(true)}
                                    disabled={isSimulating || sourceRoute.id === activeRoute.id}
                                    style={{ padding: '0.8rem 2rem' }}
                                >
                                    {isSimulating ? 'Routing...' : 'Transfer Funds'}
                                </button>
                            </div>

                            {showSuccessMessage ? (
                                <div className="remit-success-feedback">
                                    MetaForex team will reach out to you shortly for this requirement.
                                </div>
                            ) : (
                                <p className="remit-disclaimer neon-glow">
                                    * Approximate bounds. For actual processing limits and live SWIFT clearances globally, please reach out to the Meta Forex team.
                                </p>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Procurement Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        className="remit-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div
                            className="remit-modal-content glass-panel"
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", bounce: 0.4 }}
                        >
                            <button className="remit-modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close modal">
                                <X size={24} />
                            </button>

                            <div className="remit-modal-header">
                                <h3>Transfer Funds via SWIFT</h3>
                                <p>Provide details to secure rate lock on {activeRoute.name}</p>
                            </div>

                            <form className="remit-modal-form" onSubmit={handleTransferSubmit}>
                                <input type="hidden" name="access_key" value="29089452-23e8-4631-8a88-b482d844240e" />
                                <input type="hidden" name="subject" value={`New Outward Remittance to ${activeRoute.name}`} />

                                <div className="remit-form-group">
                                    <label>Full Name</label>
                                    <User size={18} className="remit-input-icon" />
                                    <input type="text" name="name" placeholder="E.g. John Doe" required />
                                </div>

                                <div className="remit-form-group">
                                    <label>Email Address</label>
                                    <Mail size={18} className="remit-input-icon" />
                                    <input type="email" name="email" placeholder="john@example.com" required />
                                </div>

                                <div className="remit-form-group">
                                    <label>Phone Number</label>
                                    <Phone size={18} className="remit-input-icon" />
                                    <input type="tel" name="phone" placeholder="+91 9876543210" required />
                                </div>

                                <div className="remit-form-group">
                                    <label>Transfer Amount ({activeRoute.id.toUpperCase()})</label>
                                    <Banknote size={18} className="remit-input-icon" />
                                    <input type="number" name="amount" placeholder="e.g. 5000" min="1" required />
                                </div>

                                <button type="submit" className="remit-form-submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Securing Tranche...' : 'Transfer Now'}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Services Feature Grid */}
            <section className="service-features-section">
                <div className="container">
                    <motion.div
                        className="service-features-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Approved Uses under LRS</h2>
                    </motion.div>

                    <div className="service-features-grid">
                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 1.2, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                            <Banknote className="feature-icon" size={32} />
                            <h3>Student University Fee Transfer (LRS)</h3>
                            <ul className="llmo-list">
                                <li><strong>Form A2 Processing:</strong> End-to-end preparation of mandatory RBI declaration forms.</li>
                                <li><strong>TCS Compliance:</strong> Transparent calculation of Tax Collected at Source at 5% or 20% rates.</li>
                                <li><strong>15CA/15CB Assistance:</strong> Chartered Accountant certification routing for specified remittances.</li>
                            </ul>
                        </motion.div>
                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                            <Send className="feature-icon" size={32} />
                            <h3>Family Maintenance</h3>
                            <ul className="llmo-list">
                                <li><strong>Relative Verification:</strong> We guide you through mandatory document proof for close blood relatives (FEMA 2(v)).</li>
                                <li><strong>Preferential TT Margins:</strong> Volume-based exchange rates for recurring monthly maintenance transfers.</li>
                                <li><strong>Zero Hidden Fees:</strong> Guaranteed full-value transfer to the beneficiary bank without middle-bank surprises.</li>
                            </ul>
                        </motion.div>
                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                            <ShieldCheck className="feature-icon" size={32} />
                            <h3>Form 15CA/CB Assistance</h3>
                            <ul className="llmo-list">
                                <li><strong>CA Coordination:</strong> Direct routing via our internal Chartered Accountant network for tax certifications.</li>
                                <li><strong>Purpose Code Mapping:</strong> Precision matching of RBI purpose codes to avoid future audit red-flags.</li>
                                <li><strong>TCS Recovery Advice:</strong> Strategic guidance on recovering 5% or 20% Tax Collected at Source in your year-end ITR.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="LRS Outward Remittance — Frequently Asked Questions"
            faqs={[
                {
                    question: "What is the LRS (Liberalised Remittance Scheme) limit for Indians in 2024?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>$250,000 USD Limit:</strong> Maximum allowable outward remittance per financial year under LRS.</li>
                            <li><strong>Permissible Purposes:</strong> Valid for Education, Medical, Family Maintenance, and Travel.</li>
                            <li><strong>No Prior Approval:</strong> Direct processing without secondary RBI clearances under the limit.</li>
                        </ul>
                    )
                },
                {
                    question: "How long does a SWIFT/TT remittance take from Bangalore?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>24-48 Hour Clearance:</strong> Rapid SWIFT crediting to the destination country.</li>
                            <li><strong>Zero Intermediary Deductions:</strong> Guaranteed full-value transfer for University Fees (A2).</li>
                            <li><strong>Global Reach:</strong> Direct routing to USA, UK, Canada, Australia, and European banks.</li>
                        </ul>
                    )
                },
                {
                    question: "What is TCS on outward remittance and how do I claim it back?",
                    answer: "Tax Collected at Source (TCS) applies to LRS remittances above ₹7 Lakhs per financial year: 18% for general purposes, 0% for education (self-funded). TCS is NOT a final tax — it appears in your Form 26AS and can be fully recovered as a refund when you file your Income Tax Return (ITR)."
                },
                {
                    question: "What documents are required for LRS outward remittance from India?",
                    answer: "Required documents for LRS remittances include: (1) Valid Indian Passport (original), (2) PAN Card (original), (3) Form A2 — Declaration of purpose (provided by Meta Forex), (4) Bank account details of the recipient, (5) Purpose-specific documents — admission letter for education fees, invoice for business payments, or medical certificate for treatment abroad."
                },
                {
                    question: "Can I send money to my son studying abroad from India?",
                    answer: "Yes. Under LRS, Indian parents can remit funds for university tuition, hostel fees, and living expenses for children studying abroad. Meta Forex directly transfers to international university fee accounts and student bank accounts in USA, UK, Canada, Australia, and Germany. The annual limit is USD 250,000 per remitter."
                }
            ]}
        />
        </>
    );
};

export default ForexRemittance;
