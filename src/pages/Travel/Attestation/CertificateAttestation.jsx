import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileKey, CopyCheck, UploadCloud, FileText, CheckCircle2, ChevronDown, Check, X, Loader2 } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './CertificateAttestation.css';

const DOC_TYPES = [
    { id: 'edu', name: 'Educational Documents' },
    { id: 'non_edu', name: 'Personal/Non-Educational' },
    { id: 'commercial', name: 'Commercial Documents' }
];

const CertificateAttestation = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Scanner & File States
    const [isScanning, setIsScanning] = useState(false);
    const [scanComplete, setScanComplete] = useState(false);
    const [selectedType, setSelectedType] = useState('edu');
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    // Modal States
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Trigger local OS file explorer
    const triggerFileSelect = () => {
        if (isScanning || scanComplete) return;
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setIsScanning(true);

            // Simulate document parsing time
            setTimeout(() => {
                setIsScanning(false);
                setScanComplete(true);

                // Mount the data capture modal shortly after success validation
                setTimeout(() => {
                    setShowModal(true);
                }, 1500);
            }, 3000);
        }
    };

    const [attestForm, setAttestForm] = useState({ name: '', phone: '', email: '' });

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
                    subject: `New Attestation/Apostille Lead: ${DOC_TYPES.find(d => d.id === selectedType)?.name}`,
                    from_name: attestForm.name,
                    email: attestForm.email,
                    message: `Attestation Request:\n\nDocument Category: ${DOC_TYPES.find(d => d.id === selectedType)?.name}\nUploaded FileName: ${selectedFile ? selectedFile.name : 'Unknown'}\nName: ${attestForm.name}\nPhone: ${attestForm.phone}\nEmail: ${attestForm.email}`
                })
            });

            const result = await response.json().catch(() => ({}));
            if (response.ok && result.success) {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    setShowModal(false);
                    setIsSuccess(false);
                    setAttestForm({ name: '', phone: '', email: '' });
                    resetScanner();
                }, 4000);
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

    const resetScanner = () => {
        setScanComplete(false);
        setIsScanning(false);
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const attestationSchema = [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Document Legalization and Apostille",
            "name": "MEA Apostille & Embassy Attestation Services",
            "description": "Document attestation, MEA apostille and embassy legalization guidance for educational and commercial certificates in Bengaluru.",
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
                    "name": "What is the Apostille process for Degree Certificates in India?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The certificate first requires State HRD Authentication where the university is located, followed by the final MEA (Ministry of External Affairs) Apostille sticker in New Delhi. Meta Forex handles this entire routing transparently."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do I need embassy attestation for the UAE from Bangalore?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. Since the UAE is not part of the Hague Convention, your document requires MEA Attestation followed by UAE Embassy Legalization in New Delhi. Our Bengaluru branch manages the secure pan-India transit."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page attestation-page">
            <SEO
                title="Certificate Attestation and Apostille Services | Bengaluru"
                description="Secure MEA Apostille and Embassy legalization for your educational, commercial, and personal documents. Meta Forex helps with attestation document checks and process guidance in Bengaluru."
                url="https://metaforex.in/travel/attestation"
                schemaMarkup={attestationSchema}
            />
            <section className="service-hero attestation-hero">
                <div className="attestation-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content attestation-hero-layout">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <CopyCheck size={16} /> MEA & Embassy Legalization
                        </div>
                        <h1 className="service-title">
                            Official Documents, <br /> <span className="text-gradient">Legitimatized.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex provides 100% compliant Document Legalization protocols from Bengaluru. We execute mandatory <strong>State HRD Verification</strong> and <strong>New Delhi MEA Apostille</strong> stamping. For non-Hague nations (like UAE/Qatar), we manage direct <strong>Embassy Attestation</strong> for Educational Degrees, Birth Certificates, and Commercial Registries.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <ShieldCheck size={20} className="trust-icon" />
                                <span>MEA Apostille Guidance</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Widget - Document Scanner */}
                    <motion.div
                        className="interactive-scanner-wrapper glass-panel"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="scanner-header">
                        <p>Preview only: your file is not uploaded through this page. Share documents on WhatsApp or at the counter after we confirm requirements.</p>
                            <h3>Document Checklist Preview</h3>
                        </div>

                        {/* Category Selector */}
                        <div className="doc-category-selector">
                            {DOC_TYPES.map(type => (
                                <button
                                    key={type.id}
                                    className={`category-btn ${selectedType === type.id ? 'active' : ''}`}
                                    onClick={() => !isScanning && setSelectedType(type.id)}
                                    disabled={isScanning}
                                >
                                    {type.name}
                                </button>
                            ))}
                        </div>

                        {/* Hidden Native File Input */}
                        <input
                            aria-label="Select a document to preview its file name locally"
                            type="file"
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        />

                        {/* Scanner Dropzone */}
                        <div
                            className={`scanner-dropzone ${isScanning ? 'scanning' : ''} ${scanComplete ? 'success' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label="Select a document to preview its file name locally. The file is not uploaded."
                            onClick={triggerFileSelect}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerFileSelect(); } }}
                        >
                            <AnimatePresence mode="wait">
                                {!isScanning && !scanComplete && (
                                    <motion.div
                                        key="idle"
                                        className="dropzone-idle"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <UploadCloud size={48} className="upload-icon" />
                                        <p><strong>Select a File to Preview</strong></p>
                                        <p>Local preview only for {DOC_TYPES.find(d => d.id === selectedType)?.name}. Nothing is uploaded.</p>
                                    </motion.div>
                                )}

                                {isScanning && (
                                    <motion.div
                                        key="scanning"
                                        className="dropzone-active"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <FileText size={64} className="document-icon scanning-pulse" />

                                        {/* CSS Laser Animation */}
                                        <div className="scanner-laser"></div>

                                        <div className="scanning-status">
                                            Checking file name locally: {selectedFile ? selectedFile.name : 'document'}...
                                        </div>
                                    </motion.div>
                                )}

                                {scanComplete && (
                                    <motion.div
                                        key="success"
                                        className="dropzone-success"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <div className="success-circle">
                                            <Check size={40} color="white" />
                                        </div>
                                        <p><strong>File Selected Locally</strong></p>
                                        <p>{selectedFile ? `'${selectedFile.name}'` : 'Document'} was selected on this device only. It has not been uploaded or authenticated. Share documents only after we confirm requirements.</p>
                                        <button className="reset-scanner-btn" onClick={(e) => { e.stopPropagation(); resetScanner(); }} aria-label="Reset Document Scanner">
                                            Select Another Document
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>

                {/* Secure Data Capture Modal */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div
                            className="visa-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="visa-modal-content glass-panel"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                            >
                                <button className="modal-close-btn" onClick={() => { setShowModal(false); resetScanner(); }} aria-label="Close Scanner Modal">
                                    <X size={24} />
                                </button>

                                {!isSuccess ? (
                                    <>
                                        <h3>Finalize Submission</h3>
                                        <p className="modal-subtitle">Your document is secured. Provide your details below to assign a Meta Forex associate.</p>

                                        <form onSubmit={handleBookingSubmit} className="visa-booking-form">
                                            <div className="form-group">
                                                <label>Attached Asset</label>
                                                <input
                                                    type="text"
                                                    disabled
                                                    value={selectedFile ? selectedFile.name : 'Unknown File'}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={attestForm.name}
                                                    onChange={(e) => setAttestForm({...attestForm, name: e.target.value})}
                                                    placeholder="As per Passport"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Phone Number</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={attestForm.phone}
                                                    onChange={(e) => setAttestForm({...attestForm, phone: e.target.value})}
                                                    placeholder="+91"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={attestForm.email}
                                                    onChange={(e) => setAttestForm({...attestForm, email: e.target.value})}
                                                    placeholder="name@example.com"
                                                />
                                            </div>

                                            <button type="submit" className="btn-primary block-btn" disabled={isSubmitting}>
                                                {isSubmitting ? <><Loader2 size={18} className="spin-icon" /> Forwarding to HQ...</> : 'Send Details to Meta Forex'}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="modal-success-state">
                                        <CheckCircle2 color="#10b981" size={64} style={{ marginBottom: '1rem' }} />
                                        <h3>Transmission Successful!</h3>
                                        <p>Your details and the appended document have been securely forwarded. A Meta Forex associate will reach out to you shortly to begin the Apostille pipeline.</p>
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </section>

            {/* Steps Grid - 3D Luxurious Flips */}
            <section className="service-features-section">
                <div className="container">
                    <motion.div
                        className="service-features-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>The Apostille Pipeline</h2>
                    </motion.div>

                    <div className="service-features-grid">
                        <motion.div
                            className="service-feature-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="step-count">01</div>
                            <h3>State Attestation (HRD/Home)</h3>
                            <ul className="llmo-list">
                                <li><strong>Educational Documents:</strong> Verified by the State Human Resource Department (HRD) where the university is located.</li>
                                <li><strong>Personal Documents:</strong> Verified by the State Home Department or General Administration Department (GAD).</li>
                            </ul>
                        </motion.div>
                        <motion.div
                            className="service-feature-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="step-count">02</div>
                            <h3>MEA Apostille Stamp</h3>
                            <ul className="llmo-list">
                                <li><strong>Hague Convention Validity:</strong> Affixation of the official Apostille sticker by the Ministry of External Affairs.</li>
                                <li><strong>Destination Rules:</strong> Legal validity depends on the destination country and document type.</li>
                            </ul>
                        </motion.div>
                        <motion.div
                            className="service-feature-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="step-count">03</div>
                            <h3>Embassy Legalization</h3>
                            <ul className="llmo-list">
                                <li><strong>Non-Hague Nations:</strong> Required for countries like UAE, Qatar, Saudi Arabia, Kuwait, and Oman.</li>
                                <li><strong>Physical Legalization:</strong> Final stamp from the destination country's embassy in New Delhi.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="Certificate Attestation & Apostille: Frequently Asked Questions"
            faqs={[
                {
                    question: "What is the difference between MEA Apostille and Embassy Attestation?",
                    answer: "MEA Apostille is a single standardized stamp accepted by all 120+ Hague Convention member countries (including USA, UK, Germany, France, Australia). Embassy Attestation is a country-specific embassy legalization required for non-Hague nations like UAE, Qatar, Saudi Arabia, Kuwait, and Oman. Apostille is NOT valid for UAE, you need a full attestation chain for the Gulf."
                },
                {
                    question: "How long does certificate attestation take for UAE from Bangalore?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>State Verification (HRD/Home):</strong> 5–10 working days at the originating state level.</li>
                            <li><strong>MEA Attestation (New Delhi):</strong> 5–7 working days for centralized authentication.</li>
                            <li><strong>UAE Embassy Legalization:</strong> 3–5 working days for the final consular stamp.</li>
                        </ul>
                    )
                },
                {
                    question: "Which documents require HRD attestation before MEA Apostille?",
                    answer: "Educational documents (degree certificates, marksheets, school certificates, diplomas) must first be verified by the State HRD Department before MEA Apostille. Personal documents (birth, marriage, PCC) go through the State Home/GAD Department. Commercial documents are notarized and then directly submitted to MEA for Apostille."
                },
                {
                    question: "Is MEA Apostille enough for working in Qatar or Saudi Arabia?",
                    answer: "No. Qatar and Saudi Arabia are not members of the Hague Convention, so MEA Apostille is not accepted. For employment in Qatar or Saudi Arabia, your documents need: State Attestation + MEA Attestation + Qatar/Saudi Embassy Legalization in New Delhi + Ministry of Foreign Affairs (MOFA) stamp after arrival in the destination country."
                },
                {
                    question: "Can Meta Forex handle certificate attestation from outside Bangalore?",
                    answer: "Yes. Meta Forex provides pan-India attestation services via courier-based document handling. We have successfully processed attestations for clients in Mumbai, Hyderabad, Chennai, Pune, Delhi, and all major Indian cities. Documents are processed through Karnataka's State HRD and MEA New Delhi regardless of your location."
                }
            ]}
        />
        </>
    );
};

export default CertificateAttestation;
