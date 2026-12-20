import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Plane, Compass, Star, ArrowRight, X, Loader2, CheckCircle2 } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import './GlobalTours.css';

const TOUR_DESTINATIONS = [
    {
        id: 'europe',
        title: 'Euro Escapade',
        subtitle: '14 Days • 6 Countries',
        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800',
        price: 'From ₹1,85,000',
        highlights: ['Eiffel Tower Dinner', 'Swiss Alps Train', 'Rome Colosseum Tour'],
        badge: 'Visa + Flight Package'
    },
    {
        id: 'maldives',
        title: 'Maldivian Bliss',
        subtitle: '5 Days • Luxury Resort',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800',
        price: 'From ₹95,000',
        highlights: ['Overwater Villa', 'Scuba Diving Session', 'Sunset Cruise']
    },
    {
        id: 'japan',
        title: 'Japan Odyssey',
        subtitle: '10 Days • Cherry Blossoms',
        image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&q=80&w=800',
        price: 'From ₹1,45,000',
        highlights: ['Mt. Fuji Tour', 'Bullet Train Pass', 'Kyoto Shrines']
    },
    {
        id: 'dubai',
        title: 'Dubai Extravaganza',
        subtitle: '6 Days • Desert Safari',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
        price: 'From ₹55,000',
        highlights: ['Burj Khalifa At The Top', 'Dune Bashing', 'Ferrari World'],
        badge: 'Bundle Deal: Visa + Flight + Forex'
    }
];

const GlobalTours = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [activeCard, setActiveCard] = useState('europe');
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '' });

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
                    subject: `New Global Tour Inquiry - ${TOUR_DESTINATIONS.find(t => t.id === activeCard)?.title}`,
                    from_name: bookingForm.name,
                    email: bookingForm.email,
                    message: `Tour Interest: ${TOUR_DESTINATIONS.find(t => t.id === activeCard)?.title}\nName: ${bookingForm.name}\nPhone: ${bookingForm.phone}\nEmail: ${bookingForm.email}`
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

    const tourSchema = [
        {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "International Tour Packages & Holiday Planning",
            "description": "Premium group packages and bespoke private itineraries to Europe, Dubai, Maldives, and Japan. Wholesale pricing guaranteed.",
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
                    "name": "What are the best international tour packages from Bengaluru?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Our most popular departures from Bangalore include the 14-day Euro Escapade, the 5-day Maldivian Bliss, and comprehensive Dubai Extravaganza packages with private flights."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Does Meta Forex provide IATA approved travel packages?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, we are a fully accredited IATA travel agency. This status allows us direct hospitality and airline contracts, ensuring 5-star quality at wholesale wholesale margins."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page gt-global-tours-page">
            <SEO
                title="International Tour Packages | Trips from Bengaluru & All Over India"
                description="Book customized travel packages and group excursions. Meta Forex is an IATA approved travel agency providing Dubai, Europe, and Asia tour packages from Bengaluru and serving clients across India."
                keywords="international tour packages from Bengaluru, customized travel packages, best travel agency in India, Bangalore Tour Operators, outdoor travel company Karnataka, group tours Europe, Leh Ladakh Tour Packages, Meghalaya tour package, Thailand Full Moon Party trip, Maldives travel agents near me, Dubai tour packages, travel agency Indiranagar, iata approved travel agency in India, reputed travel agencies"
                url="https://metaforex.in/travel/tours"
                schemaMarkup={tourSchema}
            />
            <section className="service-hero gt-tours-hero">
                <div className="gt-tours-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content gt-tours-hero-layout">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <Map size={16} /> Curated Holiday Packages
                        </div>
                        <h1 className="service-title">
                            Discover the <br /> <span className="text-gradient">Extraordinary.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex is an <strong>IATA approved travel agency</strong> providing premium <strong>International tour packages from Bengaluru</strong>. We curate bespoke private itineraries and luxury group tours across Europe, Dubai, Southeast Asia, and the Maldives. Bypass expensive retail markups and book your global holiday directly at wholesale B2B pricing.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <Star size={20} className="trust-icon" />
                                <span>5-Star Itineraries</span>
                            </div>
                            <div className="trust-item">
                                <Compass size={20} className="trust-icon" />
                                <span>End-to-End Handling</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Widget - Expanding Accordion Carousel */}
                    <motion.div
                        className="gt-accordion-carousel-container"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="gt-accordion-wrapper">
                            {TOUR_DESTINATIONS.map((tour) => {
                                const isActive = activeCard === tour.id;
                                return (
                                    <motion.div
                                        key={tour.id}
                                        className={`gt-accordion-card ${isActive ? 'active' : ''}`}
                                        onClick={() => setActiveCard(tour.id)}
                                        layout
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    >
                                        <div className="gt-card-bg" style={{ backgroundImage: `url(${tour.image})` }}>
                                            <div className="gt-card-overlay"></div>
                                        </div>

                                        <div className="gt-card-content">
                                            <div className="gt-card-title-vertical">
                                                {!isActive && <span>{tour.title}</span>}
                                            </div>

                                            <AnimatePresence>
                                                {isActive && (
                                                    <motion.div
                                                        className="gt-card-details"
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        exit={{ opacity: 0, x: 20 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <div className="gt-details-header">
                                                            <h3>{tour.title}</h3>
                                                            <span>{tour.subtitle}</span>
                                                            {tour.badge && <div style={{marginTop: '0.5rem', display: 'inline-block', padding: '0.2rem 0.6rem', fontSize: '0.75rem', background: 'rgba(45, 212, 191, 0.1)', color: 'var(--accent)', borderRadius: '12px', border: '1px solid rgba(45, 212, 191, 0.3)'}}>{tour.badge}</div>}
                                                        </div>
                                                        <ul className="gt-details-list">
                                                            {tour.highlights.map((h, i) => (
                                                                <li key={i}><CheckCircle size={14} /> {h}</li>
                                                            ))}
                                                        </ul>
                                                        <div className="gt-details-footer">
                                                            <div className="gt-price">{tour.price}</div>
                                                            <button className="gt-book-btn" onClick={() => setShowModal(true)} aria-label="Book Tour"><ArrowRight size={18} /></button>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Booking Modal Overlay */}
                <AnimatePresence>
                    {showModal && (
                        <motion.div
                            className="gt-tour-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                className="gt-tour-modal-content glass-panel"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                            >
                                <button className="gt-modal-close-btn" onClick={() => setShowModal(false)} aria-label="Close modal">
                                    <X size={24} />
                                </button>

                                {!isSuccess ? (
                                    <>
                                        <h3>Request Itinerary</h3>
                                        <p className="gt-modal-subtitle">Leave your details and our Meta Forex associate will get in touch to customize your {TOUR_DESTINATIONS.find(t => t.id === activeCard)?.title} package.</p>

                                        <form onSubmit={handleBookingSubmit} className="gt-tour-booking-form">
                                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                            <div className="gt-form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={bookingForm.name}
                                                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                                                    placeholder="Enter your name"
                                                />
                                            </div>
                                            <div className="gt-form-group">
                                                <label>Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={bookingForm.email}
                                                    onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                                                    placeholder="For receiving itineraries"
                                                />
                                            </div>
                                            <div className="gt-form-group">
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
                                                {isSubmitting ? <><Loader2 size={18} className="gt-spin-icon" /> Processing</> : 'Submit Request'}
                                            </button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="gt-modal-success-state">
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
            <section className="gt-tours-expertise-section">
                <div className="container">
                    <motion.div
                        className="gt-expertise-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Global Expertise, <span className="text-gradient">Personalized Journeys</span></h2>
                        <p>With decades of experience and B2B airline/hotel contracts globally, Meta Forex guarantees premium handling at wholesale market rates.</p>
                    </motion.div>

                    <div className="gt-expertise-grid">
                        <motion.div
                            className="gt-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="gt-expertise-icon-wrapper">
                                <Map size={24} className="gt-expertise-icon" />
                            </div>
                            <h3>End-to-End Tourist Packages</h3>
                            <p>From the moment you step out of your door to your safe return. As <strong>reputed travel agencies in Bengaluru & India</strong>, we manage customized <strong>Dubai tour packages</strong>, Europe circuits, visas, forex, and elite transfers so you never have to lift a finger.</p>
                        </motion.div>

                        <motion.div
                            className="gt-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="gt-expertise-icon-wrapper">
                                <Star size={24} className="gt-expertise-icon" />
                            </div>
                            <h3>Curated Group Packages</h3>
                            <p>Join exclusive, vetted groups traveling to the world's most sought-after destinations. Enjoy wholesale pricing without sacrificing 5-star quality.</p>
                        </motion.div>

                        <motion.div
                            className="gt-expertise-card glass-panel"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <div className="gt-expertise-icon-wrapper">
                                <Plane size={24} className="gt-expertise-icon" />
                            </div>
                            <h3>Dedicated Tour Managers</h3>
                            <p>Every group tour is accompanied by a seasoned Meta Forex tour manager, ensuring seamless check-ins, language translations, and 24/7 on-ground support.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="International Group Tours — Frequently Asked Questions"
            faqs={[
                {
                    question: "What is included in Meta Forex's all-inclusive international tour packages?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Transportation & Lodging:</strong> Return international airfare and 4-5 star graded accommodations.</li>
                            <li><strong>Meals & Logistics:</strong> Daily breakfasts/dinners and comprehensive inter-city ground transfers.</li>
                            <li><strong>Inclusions:</strong> Complete visa assistance, $500K travel insurance, all attraction entry tickets, and a dedicated Indian touring manager.</li>
                        </ul>
                    )
                },
                {
                    question: "What is the difference between a group tour and a customized private tour?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Group Tours:</strong> Fixed departure dates with 10-25 passengers, unlocking 25-40% wholesale pricing discounts.</li>
                            <li><strong>Private Tours:</strong> 100% customized flex-date itineraries with private vehicles, designed for honeymoons or families.</li>
                            <li><strong>Meta Forex Offering:</strong> We source and assemble both frameworks tailored entirely to the requested budget.</li>
                        </ul>
                    )
                },
                {
                    question: "Do I need a visa for Meta Forex's Europe tour packages from India?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Visa Requirement:</strong> Yes, Indian passports require a Schengen Visa (mainland Europe) or a UK Standard Visitor Visa.</li>
                            <li><strong>Meta Bundle:</strong> We handle complete biometric visa processing parallel with your tour booking.</li>
                            <li><strong>98% Approval Status:</strong> Guaranteed structural document auditing minimizing any likelihood of EU border rejection.</li>
                        </ul>
                    )
                },
                {
                    question: "What is a Dedicated Tour Manager and what do they do?",
                    answer: "A Dedicated Tour Manager is a Meta Forex representative who travels with your group from India (not a local guide hired at destination). They manage hotel check-ins, bus logistics, restaurant bookings, attraction queues, and currency exchange. Having an Indian tour manager fluent in Kannada, Hindi, and English significantly reduces stress for first-time international travelers."
                },
                {
                    question: "How far in advance should I book an international tour from Bangalore?",
                    answer: "For Europe and USA tours, book 3–4 months in advance to secure visa appointments, flight seats, and hotel blocks at best rates. Maldives and Southeast Asia tours (Thailand, Bali, Singapore) can typically be booked 4–6 weeks in advance. Dubai and UAE packages can be arranged in as little as 2 weeks. Contact Meta Forex at +91 98453 57630 for the next departure from Bengaluru."
                }
            ]}
        />
        </>
    );
};

// Local CheckCircle Icon to replace import
const CheckCircle = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide-check-circle" style={{ color: '#10b981', marginRight: '6px' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
);

export default GlobalTours;
