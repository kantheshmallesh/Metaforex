import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Scale } from 'lucide-react';
import ParticleWave from '../../../components/ParticleWave';
import SEO from '../../../components/SEO';
import './LegalDoc.css';

const LegalDocLayout = ({ title, icon: Icon, lastUpdated, children }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="legal-doc-page">
            <SEO
                title={`${title} | Meta Forex Legal`}
                description={`Official ${title} for Meta Forex Private Limited, a regulated FFMC in Bangalore. Last updated: ${lastUpdated}.`}
                keywords="Meta Forex legal, privacy policy, terms of service, RBI guidelines FFMC"
            />
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
                <ParticleWave />
            </div>
            <div className="stars-background" />

            <div className="container legal-doc-container">
                <motion.div
                    className="legal-doc-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="doc-icon-wrapper">
                        {Icon && <Icon size={40} className="doc-header-icon" />}
                    </div>
                    <h1 className="doc-title">{title}</h1>
                    <p className="doc-metadata">Last Updated: {lastUpdated} | Meta Forex Private Limited</p>
                </motion.div>

                <motion.div
                    className="legal-doc-content glass-panel"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="doc-text-body">
                        {children}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LegalDocLayout;
