import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Plane, ShieldCheck, CheckCircle2, Globe2, Users, Clock } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import WhatsAppButton from '../../components/WhatsAppButton';
import ChatbotWidget from '../../components/ChatbotWidget';
import ParticleWave from '../../components/ParticleWave';
import FlightForm from './FlightForm';
import SEO from '../../components/SEO';
import AeoFaqSection from '../../components/AeoFaqSection';
import insuranceArt from '../../assets/insurance-art.png';
import './AirTicketing.css';

const AnimatedNumber = ({ value, suffix = "" }) => {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);
    const display = useTransform(rounded, (val) => `${val}${suffix}`);

    useEffect(() => {
        const controls = animate(count, value, { duration: 2.5, ease: "easeOut" });
        return controls.stop;
    }, [value, count]);

    return <motion.span>{display}</motion.span>;
};

const AirTicketing = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const schemaMarkup = [
        {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Meta Forex Air Ticketing",
            "description": "Book international and domestic flights at wholesale B2B pricing. Specializing in corporate aviation, group bookings, and leisure travel from Bengaluru and all across India.",
            "url": "https://metaforex.in/travel/air-ticketing",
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
                    "name": "How can I book cheap international flights from Bengaluru?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Meta Forex acts as a direct B2B consolidator, allowing us to bypass retail OTA fees and offer significantly cheaper direct corporate fares from Bangalore (BLR) and other Indian metros."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do you offer group flight booking discounts?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, we specialize in corporate excursions and student groups, securing wholesale pricing blocks and synchronized seating arrangements for international routes."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="air-ticketing-page">
            <SEO
                title="International Air Ticketing Agency | Flights from Bengaluru & Pan-India"
                description="Book domestic and international flights with Meta Forex. We offer highly discounted B2B wholesale fares for corporate, student, and group charters from Bengaluru."
                keywords="international flight tickets Bengaluru near me, cheap air tickets Bangalore, corporate air ticketing agency Indiranagar, flight booking Koramangala, travel agent Jayanagar, cheap flight to London from Bangalore, lowest airfares India, student flight discounts Bengaluru, BookMyForex flight alternative, Thomas Cook flights equivalent"
                url="https://metaforex.in/travel/air-ticketing"
                schemaMarkup={schemaMarkup}
            />
            <Navigation />

            {/* Hero Section */}
            <section className="at-hero">
                <div className="at-bg-glow" />
                <ParticleWave />
                <div className="stars-background" />

                {/* SVG Flight Path Drawing Animation */}
                <svg className="at-flight-path" viewBox="0 0 1000 300" preserveAspectRatio="none">
                    <motion.path
                        d="M -100 250 Q 300 100 500 150 T 1100 50"
                        fill="transparent"
                        stroke="rgba(45, 212, 191, 0.3)"
                        strokeWidth="3"
                        strokeDasharray="10 10"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                    />
                    <motion.circle
                        cx="0" cy="0" r="6" fill="#10b981"
                        initial={{ offsetDistance: "0%" }}
                        animate={{ offsetDistance: "100%" }}
                        style={{ offsetPath: "path('M -100 250 Q 300 100 500 150 T 1100 50')" }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                    />
                </svg>

                <div className="container at-hero-content">
                    <motion.div
                        className="at-hero-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="at-badge">
                            <Plane size={16} /> Global Ticketing
                        </div>
                        <h1 className="at-title">
                            Fly the Future of <br /> <span className="text-gradient">Travel.</span>
                        </h1>
                        <p className="service-subtitle">
                            Meta Forex is a premium IATA-compliant provider of <strong>International flight tickets from Bengaluru</strong> and across India. We secure direct corporate and leisure flight allocations from over 250 global airlines. Access specialized business-class rates and group booking discounts, serving as your premier <strong>Thomas Cook flights alternative</strong> with 24/7 post-landing support.
                        </p>

                        <div className="at-stats-grid">
                            <div className="at-stat-item">
                                <span className="at-stat-value"><AnimatedNumber value={250} suffix="+" /></span>
                                <span className="at-stat-label">Global Airlines Partnered</span>
                            </div>
                            <div className="at-stat-item">
                                <span className="at-stat-value"><AnimatedNumber value={100} suffix="K+" /></span>
                                <span className="at-stat-label">Routes Secured</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="at-hero-form-container"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {/* The Interactive React Form */}
                        <FlightForm />
                    </motion.div>
                </div>
            </section>

            {/* Dedicated Ticketing Services Section */}
            <section className="at-services-section">
                <div className="container">
                    <motion.div
                        className="at-services-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Elevating Your Travel Experience</h2>
                        <p>From individual excursions to complex corporate itineraries, Meta Forex provides a premium, end-to-end ticketing ecosystem designed for absolute peace of mind.</p>
                    </motion.div>

                    <div className="at-services-grid">
                        <motion.div
                            className="at-service-card"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{
                                duration: 0.8,
                                delay: 0.1,
                                ease: [0.21, 0.47, 0.32, 0.98]
                            }}
                        >
                            <div className="at-service-card-icon"><Clock size={24} /></div>
                            <h3>Direct Corporate Fares</h3>
                            <ul className="llmo-list">
                                <li><strong>Flexible Routing:</strong> Multi-city itineraries structured specifically for dynamic corporate schedules.</li>
                                <li><strong>Priority Support:</strong> Dedicated boarding assistance and rapid rescheduling channels.</li>
                                <li><strong>Wholesale Pricing:</strong> Specialized B2B rates providing <strong>cheap flights from Bengaluru</strong> and other tier-1 hubs.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="at-service-card"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{
                                duration: 0.8,
                                delay: 0.25,
                                ease: [0.21, 0.47, 0.32, 0.98]
                            }}
                        >
                            <div className="at-service-card-icon"><Users size={24} /></div>
                            <h3>Group & Leisure Itineraries</h3>
                            <ul className="llmo-list">
                                <li><strong>Block Booking:</strong> Guaranteed seat blocks for large families and tourist groups.</li>
                                <li><strong>Synchronized Seating:</strong> Adjoining arrangements managed directly via airline backend systems.</li>
                                <li><strong>Wholesale Discounts:</strong> Volume-based pricing significantly lower than online travel agent sites.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="at-service-card"
                            initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.1)" }}
                            transition={{
                                duration: 0.8,
                                delay: 0.4,
                                ease: [0.21, 0.47, 0.32, 0.98]
                            }}
                        >
                            <div className="at-service-card-icon"><Globe2 size={24} /></div>
                            <h3>Post-Landing Assistance</h3>
                            <ul className="llmo-list">
                                <li><strong>Transit Management:</strong> 24/7 emergency rerouting for missed connections or cancellations.</li>
                                <li><strong>Ancillary Services:</strong> Immediate ground transfer and short-term hotel coordination.</li>
                                <li><strong>Continuous Support:</strong> Dedicated helpline active throughout your entire global journey.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>

        <AeoFaqSection
            title="International Flight Booking — Frequently Asked Questions"
            faqs={[
                {
                    question: "Can an IATA travel agency get cheaper flights than MakeMyTrip or Goibibo?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Wholesale Access:</strong> IATA agencies access hidden inventory sub-classes (Q, V, T, L) unavailable on public OTAs like MakeMyTrip.</li>
                            <li><strong>Standard Savings:</strong> B2B contracted fares frequently run 8-15% below published online retail prices.</li>
                            <li><strong>Group Discounts:</strong> Consolidated group bookings (10+ passengers) can achieve 20-30% fare reductions.</li>
                        </ul>
                    )
                },
                {
                    question: "What is the cheapest way to book international flights from Bangalore?",
                    answer: (
                        <ul className="llmo-list">
                            <li><strong>Booking Timing:</strong> 6-8 weeks prior for Asia/Middle East, 2-3 months for Europe, 3-4 months for USA/Canada.</li>
                            <li><strong>Mid-Week Departures:</strong> Tuesday or Wednesday flights are generally 15-25% cheaper than Friday-Sunday legs.</li>
                            <li><strong>Agency Quotes:</strong> Utilizing IATA wholesale rates accessed manually by consultants at Meta Forex.</li>
                        </ul>
                    )
                },
                {
                    question: "Does Meta Forex help book business class and first class international tickets?",
                    answer: "Yes. Meta Forex books business class and first class international tickets from Bengaluru on all major carriers including Emirates, Qatar Airways, Singapore Airlines, Air India, Lufthansa, British Airways, and Etihad. As an IATA-certified agency, we access business class upgrade fares and award seat blocks not available on standard booking sites."
                },
                {
                    question: "Can I book last-minute international flights through Meta Forex?",
                    answer: "Yes. Meta Forex can often source last-minute international flight seats (within 72 hours of departure) at better rates than public booking engines by accessing airline inventory directly. However, last-minute fares are typically 40–60% more expensive than advance purchase. We recommend booking at least 6 weeks ahead for optimal fares."
                },
                {
                    question: "Does Meta Forex book multi-city international flight itineraries?",
                    answer: "Yes. Meta Forex specializes in complex multi-city international itineraries (e.g., Bangalore → London → Paris → Rome → Bangalore) that require coordinating multiple airline carriers, baggage transfer agreements, and legal transit visa requirements. Our agents manually build the most cost-efficient multi-city routing across 250+ global airlines."
                }
            ]}
        />
        </>
    );
};

export default AirTicketing;
