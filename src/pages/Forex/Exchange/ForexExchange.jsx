import React, { useEffect } from 'react';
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
            "description": "Exchange major foreign currencies in Basavanagudi, Bengaluru. Indicative reference rates are shown online and the final dealing rate, fees and total are confirmed before you transact.",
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
                        "text": "Meta Forex is an Currency exchange and travel services located in NR Colony, Bengaluru. We explain the dealing rate, fees and total before you transact and confirm currency availability before you visit."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Are there any hidden margins for exchanging dollars or euros?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No. At Meta Forex, we offer indicative reference rates and confirmed counter quotes for USD, EUR, GBP, and other major currencies with complete transparency."
                    }
                }
            ]
        }
    ];

    return (
        <>
        <div className="service-page forex-exchange-page">
            <SEO 
                title="Buy and Sell Foreign Currency in Bengaluru | Meta Forex"
                description="Buy and sell major foreign currencies in Basavanagudi, Bengaluru. Indicative reference rates are shown online and the dealing rate, fees and documents are confirmed before you transact."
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
                            <TrendingUp size={16} /> Reference Rates
                        </div>
                        <h1 className="service-title">
                            Global Currency <br /> <span className="text-gradient">Exchange.</span>
                        </h1>
                        <p className="service-subtitle">
                            <strong>Buy & Sell Foreign Currency online</strong> with availability confirmed before you visit for major fiat currencies (including USD, EUR, GBP, AED, and SGD). As an <strong>Currency exchange and travel services</strong>, we explain the total cost before you transact, with indicative reference rates and confirmed counter quotes. Visit us in <strong>Basavanagudi, Bengaluru</strong> and confirm currency availability before you travel.
                        </p>

                        <div className="service-trust-indicators">
                            <div className="trust-item">
                                <ShieldCheck size={20} className="trust-icon" />
                                <span>Currency exchange and travel services</span>
                            </div>
                            <div className="trust-item">
                                <Clock size={20} className="trust-icon" />
                                <span>WhatsApp Rate Quotes</span>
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
                                <li><strong>Major Currencies:</strong> Ready physical stock of major and exotic currencies.</li>
                                <li><strong>Availability:</strong> Currency availability and denomination options are confirmed before you visit.</li>
                                <li><strong>Clear Pricing:</strong> The dealing rate, fees and total are explained before you transact.</li>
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
                            <h3>Documented service</h3>
                            <ul className="llmo-list">
                                <li><strong>Licence check:</strong> Ask us for current licence details before transacting for complete peace of mind.</li>
                                <li><strong>Documented Process:</strong> Purpose, KYC and supporting documents are checked before a transaction.</li>
                                <li><strong>Secure KYC:</strong> Professional handling of sensitive legal documentation.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>



        </div>

        <section className="silk-road-linking" style={{ padding: '4rem 0', textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Prefer carrying plastic abroad? Check out our transparent-pricing cards.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/forex/cards" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Explore Forex Cards</Link>
                    <Link to="/forex/remittance" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem' }}>Send SWIFT Remittance</Link>
                </div>
            </div>
        </section>

        <section className="container" style={{padding:'2rem 1rem'}}>
            <h2>Currency guides for Bengaluru travellers and students</h2>
            <p>Compare the total cost, not only the headline rate. Read our guides on <Link to="/insights/buy-foreign-currency-online-bangalore">buying foreign currency in Bengaluru</Link>, <Link to="/insights/airport-vs-ffmc-currency-exchange">airport versus city exchange counters</Link>, <Link to="/insights/forex-cards-vs-credit-cards-markup-fees">forex cards versus credit cards</Link> and <Link to="/insights/tcs-on-forex-how-to-claim">TCS on forex</Link>. For USD, EUR, GBP, AED, SGD, AUD, CAD or JPY, WhatsApp the amount and travel date for a dealing quote.</p>
        </section>
        <AeoFaqSection
            title="Forex Exchange: Frequently Asked Questions"
            faqs={[
                {
                    question: "What is the best exchange rate for USD to INR in Bangalore?",
                    answer: "Rates change during the day. Compare the total amount you receive after fees. Meta Forex shows indicative reference rates online and confirms the dealing quote on WhatsApp or at the counter. Call +91 98453 57630."
                },
                {
                    question: "What documents are required to buy foreign currency in India?",
                    answer: "As per RBI/FEMA regulations, you need: (1) Valid Indian Passport, (2) PAN Card (mandatory for transactions above ₹50,000), (3) Air ticket or visa as proof of travel purpose. For LRS outward remittances above ₹7 Lakhs, additional Form A2 and bank account details are required. KYC (Know Your Customer) verification is mandatory for all foreign currency transactions."
                },
                {
                    question: "How much foreign currency can I take out of India per trip?",
                    answer: "Under RBI's FEMA guidelines, you can carry a maximum of USD 3,000 (or equivalent) in physical foreign currency notes per trip abroad. For amounts above USD 3,000 up to USD 250,000 per financial year (LRS limit), currency must be in the form of Forex Cards, Traveller's Cheques, or Bank Drafts, not physical cash."
                },
                {
                    question: "Is it better to exchange currency in India or abroad?",
                    answer: "Compare the total amount you receive in India, at the airport and at your destination. Airport counters can be less competitive, so check fees and availability before you travel."
                },
                {
                    question: "What currencies does Meta Forex stock in Bangalore?",
                    answer: "Meta Forex maintains physical stock of major currencies including USD (US Dollar), EUR (Euro), GBP (British Pound), AED (UAE Dirham), SGD (Singapore Dollar), JPY (Japanese Yen), AUD (Australian Dollar), CAD (Canadian Dollar), CHF (Swiss Franc), THB (Thai Baht), MYR (Malaysian Ringgit), NZD (New Zealand Dollar), and more. Call for specific currency availability."
                }
            ]}
        />
        </>
    );
};

export default ForexExchange;
