import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, FileSearch, Fingerprint, PlaneTakeoff, CheckCircle2, ChevronRight, FileText, X, Loader2 } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './PassportAssistance.css';

const PASSPORT_STEPS = [
    {
        id: 'docs',
        title: 'Document Collation',
        icon: <FileSearch size={24} />,
        desc: 'Our experts audit your PAN card, Aadhaar, educational certificates, and address proofs to ensure 100% compliance with Regional Passport Office strict requirements.',
        action: 'Proceed to Step 2'
    },
    {
        id: 'booking',
        title: 'Application & Slot Booking',
        icon: <Book size={24} />,
        desc: 'We navigate the complex Tatkaal and Normal routing systems on the official Seva portal to secure the earliest possible biometrics appointment at your nearest PSK.',
        action: 'Proceed to Step 3'
    },
    {
        id: 'biometrics',
        title: 'PSK Biometrics Visit',
        icon: <Fingerprint size={24} />,
        desc: 'You physically visit the Passport Seva Kendra to scan your fingerprints and iris. We pre-organize your physical file so you breeze through the counters without rejection.',
        action: 'Proceed to Step 4'
    },
    {
        id: 'dispatch',
        title: 'Police Verification & Delivery',
        icon: <PlaneTakeoff size={24} />,
        desc: 'Following a successful local police verification, your passport is printed. Track your Speed Post dispatch directly to your registered home address.',
        action: 'Apply Now'
    }
];

const PassportAssistance = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [activeStep, setActiveStep] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [passportForm, setPassportForm] = useState({ name: '', phone: '', email: '', service: '' });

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
                    subject: `New Passport Service Request: ${passportForm.service}`,
                    from_name: passportForm.name,
                    email: passportForm.email,
                    message: `Passport Assistance Request:\n\nService: ${passportForm.service}\nName: ${passportForm.name}\nPhone: ${passportForm.phone}\nEmail: ${passportForm.email}`
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    setShowModal(false);
                    setIsSuccess(false);
                    setPassportForm({ name: '', phone: '', email: '', service: '' });
                }, 3500);
            } else {
                console.error("Form submission failed");
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    const passportSchema = [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Passport Application and Renewal",
            "name": "Passport Seva Consultancy & Tatkaal Booking",
            "description": "Fast-track passport applications, Tatkaal renewals, and complex reissue management. Document pre-verification included.",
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
                    "name": "How long does a Tatkaal Passport processing take in Karnataka?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "With Meta Forex's premium scheduling, a Tatkaal application via the Lalbagh or Marathahalli PSK can be processed with dispatch occurring within 1-3 working days post-biometrics."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What documents are required for a lost passport reissue?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "A lost passport requires an original Police FIR (LDR), Annexure F, address proof (Aadhaar), and date of birth proof (PAN/Marksheet). We assist in coordinating the entire administrative file."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page pa-passport-assistance-page">
            <SEO
                title="Passport Agents | Tatkaal & Renewal Consultancy in Bengaluru & India"
                description="Avoid passport processing delays. Meta Forex offers expert consultation for fresh packets, tatkaal expeditions, and lost passport reissues in Bengaluru and across India."
                keywords="best passport agents Bengaluru near me, tatkaal passport consultation Bangalore, passport renewal Indiranagar, lost passport reissue Koramangala, fast track passport sewa Jayanagar, passport agent near me Bengaluru, PCC police clearance certificate online Bangalore, passport consultant Rajajinagar, passport services Whitefield"
                url="https://metaforex.in/travel/passport"
                schemaMarkup={passportSchema}
            />
            <section className="service-hero pa-passport-hero">
                <div className="pa-passport-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content pa-passport-hero-layout">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <Book size={16} /> Passport Seva Consultancy
                        </div>
                        <h1 className="service-title">
                            Your Journey <br /> <span className="text-gradient">Starts Here.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex operates as official <strong>Passport agents in Bengaluru</strong>. We manage the entire <strong>Passport Seva</strong> documentation pipeline to prevent bureaucratic rejections. Our consultancy covers Fresh Passport Issuance, Express <strong>Tatkaal Expeditions</strong> (1-3 days), complex <strong>Lost Passport Reissues</strong> with FIR filing, and exhaustive <strong>Police Clearance Certificates (PCC)</strong>.
                        </p>

                        <div className="pa-service-trust-indicators">

                            <div className="pa-trust-item">
                                <CheckCircle2 size={20} className="pa-trust-icon" />
                                <span>Tatkaal Express Slots</span>
                            </div>
                            <div className="pa-trust-item">
                                <CheckCircle2 size={20} className="pa-trust-icon" />
                                <span>Document Pre-Verification</span>
                            </div>
                            <div className="pa-trust-item">
                                <CheckCircle2 size={20} className="pa-trust-icon" />
                                <span>Police Clearance Prep</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Widget - Progress Timeline */}
                    <motion.div
                        className="pa-interactive-timeline-wrapper glass-panel"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="pa-timeline-header">
                            <h3>The Meta Forex Process</h3>
                            <p>Select a stage to view consultancy details.</p>
                        </div>

                        <div className="pa-timeline-interactive-body">

                            {/* Vertical Progress Bar */}
                            <div className="pa-timeline-tracker">
                                {PASSPORT_STEPS.map((step, index) => {
                                    const isActive = index === activeStep;
                                    const isPast = index < activeStep;

                                    return (
                                        <div
                                            key={step.id}
                                            className={`pa-timeline-node ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                                            onClick={() => setActiveStep(index)}
                                        >
                                            <div className="pa-node-icon-wrapper">
                                                {/* Active glow indicator */}
                                                {isActive && (
                                                    <motion.div
                                                        className="pa-node-glow"
                                                        layoutId="activeGlow"
                                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                    />
                                                )}
                                                {isPast ? <CheckCircle2 size={16} className="pa-past-icon" /> : step.icon}
                                            </div>

                                            {/* Connector Line */}
                                            {index !== PASSPORT_STEPS.length - 1 && (
                                                <div className="pa-node-connector">
                                                    <motion.div
                                                        className="pa-connector-fill"
                                                        initial={{ height: 0 }}
                                                        animate={{ height: isPast ? '100%' : '0%' }}
                                                        transition={{ duration: 0.4 }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Dynamic Content Pane */}
                            <div className="pa-timeline-content-pane">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeStep}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="pa-step-detail-card"
                                    >
                                        <div className="pa-step-number">Step 0{activeStep + 1}</div>
                                        <h4>{PASSPORT_STEPS[activeStep].title}</h4>
                                        <p>{PASSPORT_STEPS[activeStep].desc}</p>

                                        <div className="pa-step-action-footer">
                                            <button
                                                className="btn-secondary"
                                                onClick={() => {
                                                    if (activeStep < PASSPORT_STEPS.length - 1) {
                                                        setActiveStep(prev => prev + 1);
                                                    } else {
                                                        setShowModal(true);
                                                    }
                                                }}
                                            >
                                                {PASSPORT_STEPS[activeStep].action} <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Mini Quick-Docs box below details */}
                                <div className="pa-quick-docs-box">
                                    <FileText size={18} className="text-accent" />
                                    <div>
                                        <strong>Pro-Tip:</strong> Name/Address mismatches across Aadhaar and PAN cause 80% of rejections. We fix this first.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Passport Booking Modal Overlay */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div
                            className="pa-passport-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="pa-passport-modal-content glass-panel"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                            >
                                <button className="pa-modal-close-btn" onClick={() => setShowModal(false)} aria-label="Close modal">
                                    <X size={24} />
                                </button>

                                {!isSuccess ? (
                                    <>
                                        <h3>Meta Forex Assistance</h3>
                                        <p className="pa-modal-subtitle">Provide your details and our passport specialists will connect with you shortly to analyze your requirements.</p>

                                        <form onSubmit={handleBookingSubmit} className="pa-passport-booking-form">
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={passportForm.name}
                                                    onChange={(e) => setPassportForm({...passportForm, name: e.target.value})}
                                                    placeholder="As per Aadhaar/PAN"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={passportForm.phone}
                                                    onChange={(e) => setPassportForm({...passportForm, phone: e.target.value})}
                                                    placeholder="+91"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={passportForm.email}
                                                    onChange={(e) => setPassportForm({...passportForm, email: e.target.value})}
                                                    placeholder="name@example.com"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Service Required</label>
                                                <select 
                                                    required 
                                                    className="service-select"
                                                    value={passportForm.service}
                                                    onChange={(e) => setPassportForm({...passportForm, service: e.target.value})}
                                                >
                                                    <option value="">Select Service type</option>
                                                    <option value="fresh">Fresh Passport</option>
                                                    <option value="tatkaal">Tatkaal Expedited</option>
                                                    <option value="reissue">Reissue / Name Change</option>
                                                    <option value="lost">Lost / Damaged Case</option>
                                                </select>
                                            </div>

                                            <button type="submit" className="btn-primary block-btn" disabled={isSubmitting}>
                                                {isSubmitting ? <><Loader2 size={18} className="spin-icon" /> Sending...</> : 'Request Call Back'}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="pa-modal-success-state">
                                        <CheckCircle2 color="#10b981" size={64} style={{ marginBottom: '1rem' }} />
                                        <h3>Request Received!</h3>
                                        <p>Your details have been securely sent. A Meta Forex team member will connect with you shortly regarding your requirement.</p>
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Service Expertise Section */}
            <section className="pa-passport-expertise-section">
                <div className="container">
                    <motion.div
                        className="pa-expertise-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Why Choose <span className="text-gradient">Meta Forex</span></h2>
                        <p>We leverage deep relationships with regional passport offices to expedite applications that usually take months.</p>
                    </motion.div>

                    <div className="pa-expertise-grid">
                        <motion.div
                            className="pa-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="pa-expertise-icon-wrapper">
                                <FileSearch size={24} className="pa-expertise-icon" />
                            </div>
                            <h3>Complex Reissue Management</h3>
                            <p>Specialized handling for name changes, lost passports, and Tatkaal renewals. We resolve tricky Aadhaar-PAN mismatch issues before they trigger a rejection.</p>
                        </motion.div>

                        <motion.div
                            className="pa-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="pa-expertise-icon-wrapper">
                                <Book size={24} className="pa-expertise-icon" />
                            </div>
                            <h3>Dedicated Slot Booking Team</h3>
                            <p>Our backend team monitors PSK portals 24/7 to legally secure canceled or expedited Tatkaal biometrics appointments, saving you weeks of waiting.</p>
                        </motion.div>

                        <motion.div
                            className="pa-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="pa-expertise-icon-wrapper">
                                <CheckCircle2 size={24} className="pa-expertise-icon" />
                            </div>
                            <h3>Police Clearance Certificate (PCC)</h3>
                            <p>We conduct mock police verification interviews and organize your physical dossier exactly how Seva officials prefer it, ensuring a seamless clearance for your <strong>PCC police clearance certificate online</strong>.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="Passport Assistance — Frequently Asked Questions"
            faqs={[
                {
                    question: "How fast is Tatkaal passport dispatched after PSK biometrics appointment?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>1-3 Working Days:</strong> Typical print and dispatch timeline after a flawless PSK biometrics appointment in Tatkaal quota.</li>
                            <li><strong>Post-Issuance Police Verification:</strong> In Tatkaal cases, the physical passport is delivered before the local police verification takes place.</li>
                            <li><strong>Downgrade Prevention:</strong> Meta Forex audits all Aadhaar/PAN data to prevent PSK officers from downgrading Tatkaal applications to Normal due to minor mismatches.</li>
                        </ul>
                    )
                },
                {
                    question: "I lost my passport — what is the process to get a new one in India?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>1. File Police FIR (LDR):</strong> Immediately lodge a Lost Document Report at the nearest jurisdiction police station.</li>
                            <li><strong>2. Preparation of Annexure:</strong> Submit a notarized self-declaration explaining the loss circumstances per MEA guidelines.</li>
                            <li><strong>3. Reissue Application:</strong> Apply on the Passport Seva portal under the 'Lost/Damaged Passport' category using your old passport number or Aadhaar trace.</li>
                        </ul>
                    )
                },
                {
                    question: "Can I travel if my Indian passport expires in 5 or 6 months?",
                    answer: "Most countries enforce a 6-Month Validity Rule — your passport must be valid for at least 6 months beyond your intended return date. Airlines will deny boarding if your passport expires sooner. If you have less than 6 months validity remaining, you must apply for a passport reissue before traveling. Meta Forex handles urgent Tatkaal reissue applications in Bangalore."
                },
                {
                    question: "What is a Police Clearance Certificate (PCC) and who needs it?",
                    answer: "A Police Clearance Certificate (PCC) is an official document issued via the Passport Seva portal confirming you have no criminal record in India. It is required for: immigration to USA, Canada, Australia; long-term employment visas to GCC countries (UAE, Qatar, Saudi Arabia); and PR applications. Meta Forex assists with PCC applications for foreign employment and immigration purposes."
                },
                {
                    question: "What is Annexure F and when is it needed for a passport?",
                    answer: "Annexure F is a Prior Intimation letter required for applying for a Tatkaal passport when you do NOT have the standard required documents available (like an Aadhaar or old passport). It must be submitted on non-judicial stamp paper of ₹10 value. Meta Forex's documentation team prepares legally valid Annexure F documents for Tatkaal applications where supporting document gaps exist."
                }
            ]}
        />
        </>
    );
};

export default PassportAssistance;
