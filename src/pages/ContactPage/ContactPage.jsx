import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, ArrowUpRight, Globe } from 'lucide-react';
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

        // Confirmed hours: Mon-Sat 09:30-19:30, Sun 10:30-14:00 IST.
        const checkISTTime = () => {
            const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
            const get = (type) => parts.find((x) => x.type === type)?.value;
            const minutes = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
            const sunday = get('weekday') === 'Sun';
            setIsOnline(sunday ? (minutes >= 630 && minutes < 840) : (minutes >= 570 && minutes < 1170));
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
        "name": "Contact Meta Forex",
        "description": "Contact Meta Forex in N.R. Colony, Bengaluru for currency exchange, forex cards, outward remittance and travel services.",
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
            "telephone": "+919845357630",
            "email": "Exchange@metaforex.in",
            "openingHours": "Mo-Sa 09:30-19:30, Su 10:30-14:00"
        }
    };

    return (
        <div className="contact-page-wrapper">
            <SEO 
                title="Contact Meta Forex | Basavanagudi, Bengaluru"
                description="Contact Meta Forex in N.R. Colony, Basavanagudi, Bengaluru for currency exchange, forex cards, outward remittance and travel services. Open Mon-Sat 9:30am-7:30pm, Sun 10:30am-2:00pm."
                url="https://metaforex.in/contact"
                schemaMarkup={contactSchema}
            />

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
                            <span className="live-dot" /> Basavanagudi, Bengaluru
                        </motion.div>
                        <motion.h1 className="cp-title" variants={fadeUp}>
                            Let's Build <br />
                            <span className="text-gradient">Something Global.</span>
                        </motion.h1>
                        <motion.p className="cp-subtitle" variants={fadeUp}>
                            Reach out for currency exchange, forex cards, outward remittance, passport assistance and visa consultations. Confirm rates, fees and documents before you transact.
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
                                <h3>Meta Forex</h3>
                                <span className="hq-badge">Primary Node</span>
                            </div>
                            <div className="branch-details">
                                <p><strong>Address:</strong><br />#15/1, 2nd main road, 7th cross,<br />N.R Colony, Bengaluru - 560004</p>
                                <p className="contact-row"><Phone size={16} /> <a href="tel:08035912707" style={{color: 'inherit', textDecoration: 'none'}}>080 359 12707</a></p>
                                <p className="contact-row"><Mail size={16} /> Exchange@metaforex.in</p>
                                <p className="contact-row"><Clock size={16} /> Mon - Sat: 9:30am to 7:30pm (IST)<br />Sun: 10:30am to 2:00pm (IST)</p>
                            </div>
                            <a 
                                href="https://www.google.com/maps/search/?api=1&query=Meta+Forex+15%2F1+2nd+Main+Road+N.R.+Colony+Basavanagudi+Bengaluru+560004" 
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
                                    Help with passport assistance, visa documentation and outward remittance, with documents and charges explained before you proceed.
                                </p>
                            </motion.div>

                            <motion.div className="cp-branch-card minor-card glass-panel cp-support-card" variants={fadeUp}>
                                <h4>WhatsApp Support</h4>
                                <p>Message us on WhatsApp during opening hours for a dealing quote and document checklist.</p>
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
                            <p>Send an enquiry and we will reply during opening hours. For a dealing quote, WhatsApp is usually faster.</p>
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
