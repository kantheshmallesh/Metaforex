import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Plane, Stethoscope, Briefcase, ChevronRight, CheckCircle2, X, Loader2 } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './TravelInsurance.css';

const COVERAGE_OPTIONS = [
    { id: 'medical', label: 'Emergency Medical (Up to $500K)', icon: <Stethoscope size={20} />, cost: 850 },
    { id: 'baggage', label: 'Lost Baggage Protection', icon: <Briefcase size={20} />, cost: 350 },
    { id: 'delay', label: 'Trip Cancellation & Delay', icon: <Plane size={20} />, cost: 600 }
];

const TravelInsurance = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [premium, setPremium] = useState(1500);
    const [activeCoverage, setActiveCoverage] = useState(['medical']); // Default active
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '' });

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const selectedCoverageLabels = activeCoverage.map(id => COVERAGE_OPTIONS.find(opt => opt.id === id)?.label).join(', ');

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: `New Travel Insurance Request - ₹${premium}`,
                    from_name: bookingForm.name,
                    email: bookingForm.email,
                    message: `Insurance Request Details:\n\nName: ${bookingForm.name}\nPhone: ${bookingForm.phone}\nEmail: ${bookingForm.email}\nSelected Coverages: ${selectedCoverageLabels}\nEstimated Premium: ₹${premium}`,
                    botcheck: e.target.botcheck ? e.target.botcheck.checked : false
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    setShowModal(false);
                    setIsSuccess(false);
                    setBookingForm({ name: '', email: '', phone: '' });
                }, 3000);
            } else {
                console.error("Form submission failed");
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    const handleToggle = (opt) => {
        if (activeCoverage.includes(opt.id)) {
            setActiveCoverage(activeCoverage.filter(id => id !== opt.id));
            setPremium(prev => prev - opt.cost);
        } else {
            setActiveCoverage([...activeCoverage, opt.id]);
            setPremium(prev => prev + opt.cost);
        }
    };

    // Calculate Shield Fill Percentage strictly for visual effect
    const shieldFillOpacity = 0.3 + (activeCoverage.length * 0.23);

    const insuranceSchema = [
        {
            "@context": "https://schema.org",
            "@type": "InsuranceAgency",
            "name": "International Travel Insurance Meta Forex",
            "description": "Zero-deductible travel insurance with a global cashless claim network. Instant coverage for medical emergencies and lost baggage.",
            "parentOrganization": {
                "@type": "Organization",
                "name": "Meta Forex"
            }
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Where can I buy cashless travel insurance online in India?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "You can instantly generate and buy a zero-deductible Meta Forex international travel insurance policy online. Our Bengaluru-based team ensures your digital policy is active before you board."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What does overseas medical insurance cover?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Our policies cover 100% of emergency medical hospitalization (up to $500K) via direct billing with over 10,000 top-tier hospitals globally, zero out-of-pocket required."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page ti-travel-insurance-page">
            <SEO
                title="International Travel Insurance Agency | Bengaluru & Across India"
                description="Buy robust zero-deductible travel insurance online with Meta Forex. Cover medical hospitalization and trip cancellations worldwide. Cashless claims for students and families."
                keywords="international travel insurance Bengaluru near me, buy travel insurance online Bangalore, cashless travel insurance Indiranagar, corporate travel insurance Koramangala, best travel insurance near me Bangalore, overseas medical insurance comparison India, student travel insurance Schengen Bengaluru, multi-trip annual insurance Rajajinagar"
                url="https://metaforex.in/travel/insurance"
                schemaMarkup={insuranceSchema}
            />
            <section className="service-hero ti-insurance-hero">
                <div className="ti-insurance-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content ti-insurance-hero-layout">

                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <Shield size={16} /> Global Medical & Transit Protection
                        </div>
                        <h1 className="service-title">
                            Never Fly <br /> <span className="text-gradient">Unprotected.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex offers comprehensive <strong>International travel insurance in Bengaluru</strong> and across India. Our <strong>zero-deductible travel insurance</strong> policies provide up to $500,000 in emergency medical hospitalization coverage. Leverage our <strong>cashless travel insurance</strong> network of 10,000+ global hospitals, fully protecting you against trip cancellations, flight delays, and lost luggage.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>Cashless Claim Network</span>
                            </div>
                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>Zero-Deductible Policies</span>
                            </div>
                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>Instant Medical Evacuation</span>
                            </div>
                            <div className="trust-item">
                                <CheckCircle2 size={20} className="trust-icon" />
                                <span>24/7 Global Distress Support</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Interactive Widget - Premium Builder */}
                    <motion.div
                        className="ti-insurance-builder-wrapper glass-panel"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="ti-builder-header">
                            <h3>Build Your Coverage</h3>
                        </div>

                        <div className="ti-builder-content">
                            {/* Visual Shield Layout */}
                            <div className="ti-shield-display-container">
                                <svg className="ti-animated-shield" viewBox="0 0 100 100">
                                    <defs>
                                        <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#10b981" />
                                            <stop offset="100%" stopColor="#059669" />
                                        </linearGradient>
                                    </defs>

                                    {/* Base Outline */}
                                    <path
                                        d="M50 5 L90 20 L90 50 C90 75 65 90 50 95 C35 90 10 75 10 50 L10 20 Z"
                                        fill="none"
                                        stroke="rgba(16, 185, 129, 0.2)"
                                        strokeWidth="2"
                                    />

                                    {/* Dynamic Fill Path */}
                                    <motion.path
                                        d="M50 5 L90 20 L90 50 C90 75 65 90 50 95 C35 90 10 75 10 50 L10 20 Z"
                                        fill="url(#shieldGrad)"
                                        animate={{ opacity: shieldFillOpacity }}
                                        transition={{ duration: 0.5 }}
                                    />

                                    {/* Central Check */}
                                    <motion.path
                                        d="M35 50 L45 60 L65 40"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: activeCoverage.length > 0 ? 1 : 0 }}
                                        transition={{ duration: 0.8 }}
                                    />
                                </svg>

                                <div className="ti-shield-status">
                                    <div className="ti-status-label">Coverage Strength</div>
                                    <div className="ti-status-value">{activeCoverage.length}/3 Layers Active</div>
                                </div>
                            </div>

                            {/* Toggles */}
                            <div className="ti-coverage-toggles">
                                {COVERAGE_OPTIONS.map(opt => {
                                    const isActive = activeCoverage.includes(opt.id);
                                    return (
                                        <div
                                            key={opt.id}
                                            className={`ti-coverage-toggle-row ${isActive ? 'active' : ''}`}
                                            onClick={() => handleToggle(opt)}
                                        >
                                            <div className="ti-toggle-info">
                                                <div className="ti-toggle-icon">{opt.icon}</div>
                                                <div className="ti-toggle-label">{opt.label}</div>
                                            </div>
                                            <div className="ti-toggle-action">
                                                <span className="ti-toggle-cost">+₹{opt.cost}</span>
                                                <div className="ti-toggle-switch">
                                                    <motion.div
                                                        className="ti-switch-knob"
                                                        layout
                                                        animate={{ x: isActive ? 20 : 0 }}
                                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <p className="ti-insurance-disclaimer-bottom">
                                <strong>* Please note: The estimated premium is indicative. Final prices may vary based on your exact travel dates, DOB and destination. Contact a Meta Forex Associate for a finalized quote.</strong>
                            </p>

                        </div>

                        <div className="ti-builder-footer">
                            <div className="ti-premium-total">
                                <label>Estimated Premium</label>
                                <motion.div
                                    className="ti-total-value"
                                    key={premium}
                                    initial={{ opacity: 0.5, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    ₹{premium.toLocaleString()}
                                </motion.div>
                            </div>
                            <button className="btn-primary" onClick={() => setShowModal(true)}>Get Insured <ChevronRight size={18} /></button>
                        </div>
                    </motion.div>
                </div>

                {/* Insurance Booking Modal Overlay */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div
                            className="ti-insurance-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="ti-insurance-modal-content glass-panel"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                            >
                                <button className="ti-modal-close-btn" onClick={() => setShowModal(false)} aria-label="Close modal">
                                    <X size={24} />
                                </button>

                                {!isSuccess ? (
                                    <>
                                        <h3>Request Coverage</h3>
                                        <p className="ti-modal-subtitle">Leave your details and our Meta Forex associate will get in touch to securely issue your ₹{premium.toLocaleString()} premium policy.</p>

                                        <form onSubmit={handleBookingSubmit} className="ti-insurance-booking-form">
                                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={bookingForm.name}
                                                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                                                    placeholder="As per Passport"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={bookingForm.email}
                                                    onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                                                    placeholder="Policy issuance email"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={bookingForm.phone}
                                                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                                                    placeholder="For WhatsApp/Call updates"
                                                />
                                            </div>
                                            <button type="submit" className="btn-primary block-btn" disabled={isSubmitting}>
                                                {isSubmitting ? <><Loader2 size={18} className="spin-icon" /> Processing</> : 'Submit Request'}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="ti-modal-success-state">
                                        <CheckCircle2 color="#10b981" size={64} style={{ marginBottom: '1rem' }} />
                                        <h3>Request Received!</h3>
                                        <p>Our Meta Forex Associate will get in touch with you shortly. You will now be redirected.</p>
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Service Expertise Section */}
            <section className="ti-insurance-expertise-section">
                <div className="container">
                    <motion.div
                        className="ti-expertise-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Comprehensive <span className="text-gradient">Peace of Mind</span></h2>
                        <p>We combine advanced underwriting with an elite global support network so you never face a crisis alone.</p>
                    </motion.div>

                    <div className="service-features-grid">
                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <Stethoscope className="feature-icon" size={32} />
                            <h3>Total Cashless Care</h3>
                            <ul className="llmo-list">
                                <li><strong>Global Network:</strong> Direct billing with 10,000+ top-tier hospitals worldwide.</li>
                                <li><strong>Zero Out-of-Pocket:</strong> We handle payments directly so you focus on recovery.</li>
                                <li><strong>Emergency Evacuation:</strong> Priority medical air-lift coverage for critical cases.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <Shield className="feature-icon" size={32} />
                            <h3>Zero-Deductible Policy</h3>
                            <ul className="llmo-list">
                                <li><strong>100% Coverage:</strong> The underwriter pays from dollar one with no hidden caveats.</li>
                                <li><strong>No Thresholds:</strong> Unlike budget plans, you don't pay the first $100-$250.</li>
                                <li><strong>Comprehensive Shield:</strong> Full protection for trip delays, loss of baggage, and more.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <Briefcase className="feature-icon" size={32} />
                            <h3>Corporate & Student</h3>
                            <ul className="llmo-list">
                                <li><strong>Schengen Compliant:</strong> Fast-track €30,000+ coverage for visa requirements.</li>
                                <li><strong>Univeristy Standard:</strong> Specialized plans for students going to USA, UK, and Canada.</li>
                                <li><strong>24/7 Helpline:</strong> Global distress support line available across all timezones.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="Travel Insurance — Frequently Asked Questions"
            faqs={[
                {
                    question: "How much medical coverage do I need for international travel from India?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>North America (USA/Canada):</strong> Minimum $100,000 USD coverage strongly recommended due to high regional medical costs ($5,000-$20,000/day).</li>
                            <li><strong>Europe (Schengen):</strong> Minimum €30,000 coverage is a strict legal mandate for visa issuance.</li>
                            <li><strong>Meta Forex Shield:</strong> Comprehensive policies covering up to $500,000 across 10,000+ global hospital networks.</li>
                        </ul>
                    )
                },
                {
                    question: "Is travel insurance mandatory for a Schengen visa?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Legal Mandate:</strong> Yes, a minimum of €30,000 (approx. ₹27 Lakhs) emergency coverage is compulsory for all Schengen visas.</li>
                            <li><strong>Repatriation:</strong> The underwriter must cover emergency medical evacuation and mortal remains repatriation.</li>
                            <li><strong>Duration:</strong> The active coverage window must encapsulate your entire physical stay within the Schengen zone.</li>
                        </ul>
                    )
                },
                {
                    question: "Does travel insurance cover pre-existing medical conditions?",
                    answer: "Standard algorithmic travel insurance policies from aggregators routinely exclude pre-existing conditions. To cover sudden exacerbations of pre-existing health issues (diabetes, heart conditions, hypertension) while abroad, you need a specialized underwriting rider added to your policy. Meta Forex's risk advisors can source pre-existing condition riders from underwriters that online aggregators don't access."
                },
                {
                    question: "What is a zero-deductible travel insurance policy?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Zero Out-of-Pocket:</strong> The insurer handles 100% of the claim from the very first dollar billed (no initial threshold cost to you).</li>
                            <li><strong>Standard Deductibles:</strong> Budget online plans hide $100-$250 deductibles (forcing you to pay the first ₹20,000).</li>
                            <li><strong>Corporate Shields:</strong> Meta Forex exclusively provides zero-deductible policies to ensure complete cashless peace of mind.</li>
                        </ul>
                    )
                },
                {
                    question: "What does trip cancellation coverage in travel insurance include?",
                    answer: "Trip cancellation coverage reimburses you for non-refundable pre-paid expenses (flights, hotels, tour packages) if you must cancel your trip due to medical emergencies, natural disasters, airline insolvency, or visa rejection. Meta Forex's comprehensive travel plans include trip cancellation and trip interruption coverage with reimbursement of up to 100% of pre-paid trip costs."
                }
            ]}
        />
        </>
    );
};

export default TravelInsurance;
