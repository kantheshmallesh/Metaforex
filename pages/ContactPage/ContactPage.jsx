import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, ArrowUpRight, Globe } from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import WhatsAppButton from '../../components/WhatsAppButton';
import ChatbotWidget from '../../components/ChatbotWidget';
import ParticleWave from '../../components/ParticleWave';
import SEO from '../../components/SEO';
import './ContactPage.css';

const ContactPage = () => {
    const [isOnline, setIsOnline] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Check if IST time is between 9:00 AM and 10:00 PM
        const checkISTTime = () => {
            const now = new Date();
            const istOptions = { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false };
            const istTime = new Intl.DateTimeFormat('en-US', istOptions).format(now);
            const hour = parseInt(istTime, 10);

            // 9 AM to 9:59 PM is considered Online
            if (hour >= 9 && hour < 22) {
                setIsOnline(true);
            } else {
                setIsOnline(false);
            }
        };

        checkISTTime();
        // Optional: Check every minute if they cross the threshold while staying on the page
        const interval = setInterval(checkISTTime, 60000);
        return () => clearInterval(interval);
    }, []);

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const contactSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Meta Forex Headquarters",
        "description": "Reach out to Meta Forex Headquarters based in NR Colony, Bengaluru for enterprise-grade forex reserves, premium air ticketing, or multi-currency remittances serving all over India.",
        "mainEntity": {
            "@type": "LocalBusiness",
            "name": "Meta Forex",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "#15/1, 2nd main road, 7th cross, N.R Colony, Basavanagudi",
                "addressLocality": "Bengaluru",
                "postalCode": "560004",
                "addressRegion": "Karnataka",
                "addressCountry": "IN"
            },
            "areaServed": [
                { "@type": "City", "name": "Bengaluru" },
                { "@type": "State", "name": "Karnataka" },
                { "@type": "Country", "name": "India" }
            ],
            "telephone": "08035912707",
            "email": "Exchange@metaforex.in",
            "openingHours": "Mo-Sa 09:30-19:30, Su 10:30-14:00"
        }
    };

    return (
        <div className="contact-page-wrapper">
            <SEO 
                title="Contact Meta Forex | HQ in Bengaluru, Serving Rest of India"
                description="Contact Meta Forex Headquarters based in NR Colony, Bengaluru. Providing foreign exchange, travel ticketing, and outward remittance natively across Karnataka and explicitly all over India."
                keywords="foreign exchange home delivery Bengaluru, forex branch near me, currency exchange open today, contact Meta Forex, forex exchange NR colony, Basavanagudi foreign exchange, travel agency Karnataka, buy forex currency India, RBI authorized FFMC near me, pan India forex delivery"
                url="https://metaforex.in/contact"
                schemaMarkup={contactSchema}
            />
            <Navigation />

            {/* Immersive Dark Hero */}
            <section className="cp-hero">
                <ParticleWave />
                <div className="stars-background" />
                <div className="cp-hero-bg-glow" />

                <div className="container cp-hero-content">
                    <motion.div
                        className="cp-hero-text"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="show"
                    >
                        <motion.div className="cp-badge" variants={fadeUp}>
                            <span className="live-dot" /> global operations active
                        </motion.div>
                        <motion.h1 className="cp-title" variants={fadeUp}>
                            Let's Build <br />
                            <span className="text-gradient">Something Global.</span>
                        </motion.h1>
                        <motion.p className="cp-subtitle" variants={fadeUp}>
                            Reach out to our headquarters for live LRS exchange rates, zero-markup Forex card issuance, expedited passport slots, and global visa consultations.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Headquarters / Branch Visualizer Dashboard */}
            <section className="cp-branches-section">
                <div className="container">
                    <motion.div
                        className="cp-branches-grid"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {/* Main HQ Node */}
                        <motion.div className="cp-branch-card hq-card glass-panel" variants={fadeUp}>
                            <div className="card-glow" />
                            <div className="branch-header">
                                <MapPin size={24} className="accent-icon" />
                                <h3>Meta Forex Headquarters</h3>
                                <span className="hq-badge">Primary Node</span>
                            </div>
                            <div className="branch-details">
                                <p><strong>Address:</strong><br />#15/1, 2nd main road, 7th cross,<br />N.R Colony, Bengaluru - 560004</p>
                                <p className="contact-row"><Phone size={16} /> <a href="tel:08035912707" style={{color: 'inherit', textDecoration: 'none'}}>080 359 12707</a></p>
                                <p className="contact-row"><Mail size={16} /> Exchange@metaforex.in</p>
                                <p className="contact-row"><Clock size={16} /> Mon - Sat: 9:30am to 7:30pm (IST)<br />Sun: 10:30am to 2:00pm (IST)</p>
                            </div>
                            <a 
                                href="https://maps.app.goo.gl/5ooN2Un4yS1DiUnZA" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                style={{ 
                                    marginTop: '1.5rem', 
                                    width: '100%', 
                                    height: '200px', 
                                    borderRadius: '12px', 
                                    overflow: 'hidden', 
                                    border: '2px solid rgba(45, 212, 191, 0.3)',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundImage: "url('/map-location.png')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    textDecoration: 'none',
                                    color: 'white',
                                    transition: 'border-color 0.3s ease, background 0.3s ease'
                                }}
                                className="fallback-map-card"
                            >
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundColor: 'rgba(10, 15, 30, 0.75)',
                                    backdropFilter: 'blur(2px)', 
                                    pointerEvents: 'none'
                                }}></div>
                                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <MapPin size={40} style={{ color: 'var(--accent)', marginBottom: '0.5rem', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.8))' }} />
                                    <h4 style={{ margin: 0, fontSize: '1.2rem', letterSpacing: '0.05em', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>View on Google Maps</h4>
                                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#e2e8f0', textShadow: '0 1px 2px rgba(0,0,0,0.8)', fontWeight: 500 }}>Basavanagudi, Bengaluru</p>
                                </div>
                            </a>
                        </motion.div>

                        {/* Secondary Interactive Nodes */}
                        <div className="cp-secondary-nodes">
                            <motion.div className="cp-branch-card minor-card glass-panel" variants={fadeUp}>
                                <div className="branch-header">
                                    <MapPin size={20} className="text-secondary" />
                                    <h4>Kanthesh M.D</h4>
                                </div>
                                <p className="contact-row">
                                    <Phone size={14} />
                                    <a href="tel:+919845357630" className="phone-link">+91 98453 57630</a>
                                </p>
                                <div className={`node-status ${!isOnline ? 'status-offline' : ''}`}>
                                    <span className={isOnline ? 'live-dot' : 'offline-dot'} />
                                    {isOnline ? 'Online' : 'Offline'}
                                </div>
                            </motion.div>

                            <motion.div className="cp-branch-card minor-card glass-panel" variants={fadeUp}>
                                <div className="branch-header">
                                    <MapPin size={20} className="text-secondary" />
                                    <h4>Bhavana M.D</h4>
                                </div>
                                <p className="contact-row">
                                    <Phone size={14} />
                                    <a href="tel:+919845357637" className="phone-link">+91 98453 57637</a>
                                </p>
                                <div className={`node-status ${!isOnline ? 'status-offline' : ''}`}>
                                    <span className={isOnline ? 'live-dot' : 'offline-dot'} />
                                    {isOnline ? 'Online' : 'Offline'}
                                </div>
                            </motion.div>

                            {/* Redesigned Attractive Tile: Strategic Travel & Compliance */}
                            <motion.div 
                                className="cp-branch-card minor-card glass-panel cp-premium-node" 
                                variants={fadeUp}
                                style={{ 
                                    background: 'linear-gradient(135deg, rgba(45, 212, 191, 0.15), rgba(45, 212, 191, 0.05))',
                                    border: '1px solid var(--accent-primary)',
                                    boxShadow: '0 0 20px rgba(45, 212, 191, 0.1)'
                                }}
                            >
                                <div className="branch-header">
                                    <Globe size={20} className="accent-icon" />
                                    <h4 style={{ color: 'var(--accent-primary)', letterSpacing: '0.05em' }}>Premier Travel Hub</h4>
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginTop: '0.5rem' }}>
                                    Authorized RBI FFMC experts in tatkaal passport renewal, diplomatic visa clusters, and zero-leakage LRS remittances.
                                </p>
                            </motion.div>

                            <motion.div className="cp-branch-card minor-card glass-panel cp-support-card" variants={fadeUp}>
                                <h4>24/7 Digital Support</h4>
                                <p>Chat with our AI bot or message us directly on WhatsApp for instant rates and assistance.</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Immersive Contact Form Integration */}
            <section className="cp-form-section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="cp-form-header">
                            <h2>Direct <span className="text-gradient">Transmission.</span></h2>
                            <p>Send a secure payload to our routing system. Our agents typically respond within 15 minutes during active market hours.</p>
                        </div>
                        {/* 
                            We reuse the robust Contact component.
                            The CSS handles making it flow seamlessly into this new page. 
                        */}
                        <div className="cp-contact-inject">
                            <Contact />
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
