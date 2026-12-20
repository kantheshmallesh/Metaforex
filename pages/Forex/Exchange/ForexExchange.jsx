import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, TrendingUp, ShieldCheck, Globe, Clock, CheckCircle2, User, Mail as MailIcon, Phone as PhoneIcon, X } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import AeoFaqSection from '../../../components/AeoFaqSection';
import CurrencyConverterWidget from '../../../components/CurrencyConverterWidget';

import './ForexExchange.css';

const ForexExchange = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);



    const fxSchema = [
        {
            "@context": "https://schema.org",
            "@type": "FinancialService",
            "name": "Live Foreign Currency Exchange in Bengaluru",
            "description": "Exchange over 50+ fiat currencies instantly at live interbank-linked market rates. Zero hidden markups.",
            "provider": {
                "@type": "LocalBusiness",
                "name": "Meta Forex"
            },
            "areaServed": ["Bengaluru", "Indiranagar", "Koramangala", "Whitefield", "Jayanagar", "MG Road"],
            "currenciesAccepted": "USD, EUR, GBP, AUD, CAD, SGD, AED, CHF, JPY"
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Where can I exchange money safely in Bengaluru?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Meta Forex is an RBI-Authorized FFMC located in NR Colony, Bengaluru. We offer live lock-in rates with zero hidden margins and provide doorstep delivery across Koramangala, Indiranagar, and Whitefield."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Are there any hidden margins for exchanging dollars or euros?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No. At Meta Forex, we offer live interbank-linked wholesale rates for USD, EUR, GBP, and 50+ other currencies with complete transparency."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page forex-exchange-page">
            <SEO 
                title="Best Live Currency Exchange in Bengaluru | Meta Forex HQ"
                description="Buy and sell 50+ foreign currencies at the lowest market rates in Bengaluru. RBI Authorized. We offer live lock-in rates for USD, EUR, GBP, AED, and more with zero hidden margins."
                keywords="best currency exchange Bengaluru near me, buy USD Bangalore, sell foreign currency Koramangala, Forex rates Indiranagar, money changer Jayanagar, exchange dollars NR Colony, currency exchange Whitefield, live forex rates India, BookMyForex alternative Bangalore, Thomas Cook forex equivalent, cheapest dollar rates Bengaluru"
                url="https://metaforex.in/forex/exchange"
                schemaMarkup={fxSchema}
                speakableContent=".service-title, .service-subtitle"
            />

            {/* Hero Section */}
            <section className="service-hero">
                <div className="hero-glow-blob" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container service-hero-content">

                    {/* Left Typography */}
                    <motion.div
                        className="service-hero-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="service-badge">
                            <TrendingUp size={16} /> Live Market Rates
                        </div>
                        <h1 className="service-title">
                            Global Currency <br /> <span className="text-gradient">Exchange.</span>
                        </h1>
                        <p className="service-subtitle">
                            <strong>Buy & Sell Foreign Currency online</strong> with instant availability for over 50+ fiat currencies (including USD, EUR, GBP, AED, and SGD). As an <strong>RBI Authorized FFMC</strong>, we bypass heavy bank margins to offer precise live interbank-linked exchange rates. Enjoy immediate over-the-counter liquidity in <strong>Bengaluru, Karnataka</strong> or schedule secure <strong>forex doorstep delivery</strong> across Pan-India.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <ShieldCheck size={20} className="trust-icon" />
                                <span>RBI Authorized FFMC</span>
                            </div>
                            <div className="trust-item">
                                <Clock size={20} className="trust-icon" />
                                <span>Real-Time Rate Locks</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Interactive Widget - Live Calculator */}
                    <motion.div
                        className="interactive-widget-container"
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <CurrencyConverterWidget />
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="service-features-section">
                <div className="container">
                    <motion.div
                        className="service-features-header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Why exchange with us?</h2>
                    </motion.div>

                    <div className="service-features-grid">
                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <Globe className="feature-icon" size={32} />
                            <h3>Physical Stock</h3>
                            <ul className="llmo-list">
                                <li><strong>50+ Currencies:</strong> Ready physical stock of major and exotic currencies.</li>
                                <li><strong>Immediate Liquidity:</strong> High-volume availability for instant OTC conversion.</li>
                                <li><strong>Zero Commission:</strong> Direct market rates with no hidden retail markups.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <CheckCircle2 className="feature-icon" size={32} />
                            <h3>Total Authenticity</h3>
                            <ul className="llmo-list">
                                <li><strong>Machine Verified:</strong> Every note passess through UV/MG detector arrays.</li>
                                <li><strong>Serial Tracking:</strong> Transparent batch issuance for audited compliance.</li>
                                <li><strong>Pristine Notes:</strong> We only issue crisp, latest-series high-quality banknotes.</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="service-feature-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <ShieldCheck className="feature-icon" size={32} />
                            <h3>RBI Authorized</h3>
                            <ul className="llmo-list">
                                <li><strong>FFMC Licensed:</strong> Fully authorized by RBI for complete peace of mind.</li>
                                <li><strong>FEMA Compliant:</strong> 100% adherence to legal foreign exchange guidelines.</li>
                                <li><strong>Secure KYC:</strong> Professional handling of sensitive legal documentation.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>



        </div>

        <section className="silk-road-linking" style={{ padding: '4rem 0', textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Prefer carrying plastic abroad? Check out our zero-markup cards.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/forex/cards" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Explore Forex Cards</Link>
                    <Link to="/forex/remittance" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Send SWIFT Remittance</Link>
                </div>
            </div>
        </section>

        <AeoFaqSection
            title="Forex Exchange — Frequently Asked Questions"
            faqs={[
                {
                    question: "What is the best exchange rate for USD to INR in Bangalore?",
                    answer: "The best USD/INR rates in Bangalore are available at RBI-Authorized Full Fledged Money Changers (FFMCs) like Meta Forex at NR Colony, Basavanagudi. We offer live interbank-linked rates — typically 4–8% better than Kempegowda International Airport counters and 2–3% better than major retail banks. Call +91 98453 57630 for today's live rate."
                },
                {
                    question: "What documents are required to buy foreign currency in India?",
                    answer: "As per RBI/FEMA regulations, you need: (1) Valid Indian Passport, (2) PAN Card (mandatory for transactions above ₹50,000), (3) Air ticket or visa as proof of travel purpose. For LRS outward remittances above ₹7 Lakhs, additional Form A2 and bank account details are required. KYC (Know Your Customer) verification is mandatory for all foreign currency transactions."
                },
                {
                    question: "How much foreign currency can I take out of India per trip?",
                    answer: "Under RBI's FEMA guidelines, you can carry a maximum of USD 3,000 (or equivalent) in physical foreign currency notes per trip abroad. For amounts above USD 3,000 up to USD 250,000 per financial year (LRS limit), currency must be in the form of Forex Cards, Traveller's Cheques, or Bank Drafts — not physical cash."
                },
                {
                    question: "Is it better to exchange currency in India or abroad?",
                    answer: "Always exchange your Indian Rupees to foreign currency in India before departure. Exchanging at your destination country is invariably more expensive — typically 5–15% worse rates. Airports at both ends charge the highest premiums. The best rates are at RBI-authorized FFMCs in Bangalore, which source currency at near-interbank rates."
                },
                {
                    question: "What currencies does Meta Forex stock in Bangalore?",
                    answer: "Meta Forex maintains physical stock of 50+ currencies including USD (US Dollar), EUR (Euro), GBP (British Pound), AED (UAE Dirham), SGD (Singapore Dollar), JPY (Japanese Yen), AUD (Australian Dollar), CAD (Canadian Dollar), CHF (Swiss Franc), THB (Thai Baht), MYR (Malaysian Ringgit), NZD (New Zealand Dollar), and more. Call for specific currency availability."
                }
            ]}
        />
        </>
    );
};

export default ForexExchange;
