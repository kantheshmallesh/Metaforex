import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AnimatedCounter = ({ to, suffix = "", duration = 2 }) => {
    const [value, setValue] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: false, margin: "-50px" });

    useEffect(() => {
        if (inView) {
            import("framer-motion").then(({ animate }) => {
                animate(0, to, {
                    duration: duration,
                    ease: "easeOut",
                    onUpdate: (v) => setValue(Math.round(v))
                });
            });
        }
    }, [inView, to, duration]);

    return <span ref={ref}>{value}{suffix}</span>;
};

const AboutUs = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.div
                    className="about-header-centered"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <span className="about-subtitle" style={{ display: 'inline-block', marginBottom: '0.5rem', fontSize: '1rem', letterSpacing: '0.2em' }}>Our Legacy</span>
                    <h2 className="about-title" style={{ fontSize: '3.5rem' }}>Trust Built Across <span className="text-gradient">Borders.</span></h2>
                </motion.div>

                <div className="about-container">

                    <motion.div
                        className="about-image-wrapper"
                        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                    >
                        <div className="about-image-overlay">
                            <motion.div
                                className="auth-badge-large"
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: false }}
                                transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                            >
                                <ShieldCheck size={48} className="logo-icon" />
                                <div>
                                    <div className="auth-badge-title">RBI Authorized</div>
                                    <div style={{ color: 'var(--text-secondary)' }}>Full Fledged Money Changer</div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="about-desc">
                            <strong>Meta Forex</strong> is an <Link to="/forex/exchange" style={{ color: 'var(--accent)', textDecoration: 'none' }}>RBI-Authorized Full Fledged Money Changer (FFMC)</Link> headquartered in NR Colony, Basavanagudi, Bengaluru. We provide OTC currency exchange for 50+ global currencies, SWIFT-based <Link to="/forex/remittance" style={{ color: 'var(--accent)', textDecoration: 'none' }}>LRS outward remittance</Link> (up to $250,000 USD/year), and zero-markup multi-currency Forex Cards — all at live interbank-linked rates with zero hidden commission.
                        </p>
                        <p className="about-desc">
                            As an <strong>IATA-approved travel agency</strong>, Meta Forex also manages international flight ticketing (250+ airlines), luxury group tours to Europe, Dubai, and Maldives, zero-deductible travel insurance (up to $500K), visa assistance for 25+ countries, Tatkaal passport expeditions, and MEA Apostille attestation — making us the single-window financial and travel solution provider across <strong>Bengaluru & Pan-India</strong>.
                        </p>

                        <div className="stats-grid">
                            <div className="stat-item">
                                <span className="stat-value"><AnimatedCounter to={50} suffix="+" /></span>
                                <span className="stat-label">Different Currencies Exchanged</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value"><AnimatedCounter to={100} suffix="K+" duration={2.5} /></span>
                                <span className="stat-label">Happy Clients</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

        </section>
    );
};

export default AboutUs;
