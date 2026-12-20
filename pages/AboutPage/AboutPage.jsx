import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Globe, Users, Building } from 'lucide-react';
import ParticleWave from '../../components/ParticleWave';
import SEO from '../../components/SEO';
import './AboutPage.css';

const AboutPage = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const aboutSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Meta Forex - Bengaluru's Premier RBI Authorized FFMC",
        "url": "https://metaforex.in/about",
        "description": "Learn about Meta Forex's legacy of trust. Headquartered in NR Colony, Basavanagudi, we provide secure foreign exchange and global travel solutions across Karnataka and India.",
        "publisher": {
            "@type": "Organization",
            "name": "Meta Forex"
        }
    };

    const values = [
        {
            icon: <ShieldCheck size={32} />,
            title: "Absolute Security",
            desc: "As an RBI-Authorized Full Fledged Money Changer (FFMC), every transaction is governed by FEMA 1999 and RBI's Foreign Exchange Management regulations. KYC (PAN + Passport) is mandatory for all outward remittances."
        },
        {
            icon: <Globe size={32} />,
            title: "Global Reach",
            desc: "OTC conversion available for 50+ fiat currencies including USD, EUR, GBP, AED, SGD, JPY, CAD, and AUD at live interbank-linked exchange rates with zero hidden commission fees."
        },
        {
            icon: <Users size={32} />,
            title: "Client Centric",
            desc: "From individual travelers needing Schengen visa funds to corporates executing bulk B2B Telegraphic Transfers (TT), our expert advisors provide same-day processing under LRS ($250,000/year limit)."
        },
        {
            icon: <Building size={32} />,
            title: "Heritage",
            desc: "Headquartered at #15/1, NR Colony, Basavanagudi, Bengaluru — an institutionally trusted currency house serving Karnataka and Pan-India clients for over two decades with zero compliance violations."
        }
    ];

    return (
        <motion.div
            className="about-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
        >
            <SEO
                title="About Meta Forex | Top FFMC in Bengaluru & India"
                description="Discover Meta Forex, Bengaluru's most trusted RBI Authorized Full Fledged Money Changer. Headquartered in NR Colony, we offer secure foreign exchange delivery all over India."
                keywords="top forex companies in India, best forex agency Bengaluru, trusted foreign exchange dealer, corporate travel foreign exchange, overseas education forex consultant, RBI authorized FFMC Bangalore, trusted currency exchange NR Colony, Basavanagudi money changer, secure forex transactions India"
                url="https://metaforex.in/about"
                schemaMarkup={aboutSchema}
            />
            {/* Cinematic Hero */}
            <section className="about-hero">
                <div className="particles-container">
                    <ParticleWave />
                </div>
                <div className="about-hero-bg"></div>
                <div className="container about-hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <span className="hero-subtitle">Our Purpose</span>
                        <h1 className="hero-title">Redefining the <br /><span className="text-gradient">Financial Frontier.</span></h1>
                        <p className="hero-desc">
                            Meta Forex is an RBI-Authorized Full Fledged Money Changer (FFMC) headquartered in Bengaluru, Karnataka. We specialize in live foreign exchange (Forex), corporate outward remittances (Telegraphic Transfers), global air ticketing, multi-currency prepaid travel cards, and comprehensive international visa assistance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Core Values Grid */}
            <section className="about-values">
                <div className="container">
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                className="value-card"
                                initial={{ opacity: 0, y: 80, rotateX: -45, scale: 0.9, filter: "brightness(0.5)" }}
                                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "brightness(1)" }}
                                viewport={{ once: false, amount: 0.2, margin: "50px" }}
                                transition={{ duration: 0.7, type: "spring", bounce: 0.4, delay: i * 0.15 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div className="value-icon-wrapper">
                                    {v.icon}
                                </div>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Legacy & History text block */}
            <section className="about-legacy">
                <div className="container">
                    <motion.div
                        className="legacy-content-box"
                        initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="legacy-text-inner">
                            <h2>A Legacy of <span className="text-gradient">Trust.</span></h2>
                            <p>
                                Meta Forex (Authorized by the Reserve Bank of India) has rapidly grown into a cornerstone institution for currency logistics in Bengaluru. Operating from our central headquarters in NR Colony, Basavanagudi, we provide our clients with institutional-grade foreign exchange rates and priority processing.
                            </p>
                            <p>
                                Today, we process high-volume fiat combinations, facilitating seamless B2B transactions, securing corporate travel itineraries, and executing immediate LRS Telegraphic Transfers (TT) for international student university fees. As a trusted FFMC, our strict adherence to FEMA directives ensures every global transfer clears with unprecedented security.
                            </p>
                            <div className="auth-stamp">
                                <ShieldCheck size={24} className="accent-icon" />
                                <span>Official Full Fledged Money Changer under RBI regulations.</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>



            {/* Leadership & Expertise (EEAT) */}
            <section className="about-leadership">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Leadership & <span className="text-gradient">Expertise.</span></h2>
                    </motion.div>

                    <div className="leadership-grid">
                        <motion.div
                            className="leader-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <div className="leader-avatar">
                                <img 
                                    src="/kanthesh-profile.png" 
                                    alt="Kanthesh M.D - Managing Director" 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', padding: '10px' }}
                                />
                            </div>
                            <h3 className="leader-name">Kanthesh M.D</h3>
                            <div className="leader-title">Founder & Managing Director</div>
                            <p className="leader-bio">
                                With a profound understanding of global currency markets and FEMA compliance, Kanthesh spearheads the strategic vision of Meta Forex. He ensures that our institutional and retail operations maintain the highest standards of financial integrity.
                            </p>
                        </motion.div>

                        <motion.div
                            className="leader-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <div className="leader-avatar">
                                <img 
                                    src="/bhavana-profile.png" 
                                    alt="Bhavana M.D - Managing Director" 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', padding: '10px' }}
                                />
                            </div>
                            <h3 className="leader-name">Bhavana M.D</h3>
                            <div className="leader-title">Founder & Managing Director</div>
                            <p className="leader-bio">
                                Bhavana drives operational excellence and client relationships at Meta Forex. Her expertise in cross-border tourism and financial structuring guarantees a seamless and secure experience for every traveler and corporate partner.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

        </motion.div>
    );
};

export default AboutPage;
