import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import WhatsAppButton from '../../components/WhatsAppButton';
import ChatbotWidget from '../../components/ChatbotWidget';
import ParticleWave from '../../components/ParticleWave';
import SEO from '../../components/SEO';
import '../../components/Stars.css'; // Inheriting the global stars aesthetic
import './PlaceholderPage.css';

const PlaceholderPage = ({ pageTitle }) => {
    useEffect(() => {
        window.scrollTo(0, 0); // Always start at the top
    }, [pageTitle]);

    return (
        <div className="placeholder-wrapper">
            <SEO
                title={`${pageTitle} | Meta Forex Next-Gen`}
                description={`Get ready for the launch of ${pageTitle} by Meta Forex. Premium forex and travel services in Bangalore coming soon.`}
                keywords="Meta Forex upcoming services, new forex services Bangalore"
            />
            <Navigation />
            <div className="placeholder-hero">
                <div className="placeholder-bg-glow" />
                <ParticleWave />
                <div className="stars-background" />

                <div className="container placeholder-content">
                    <motion.div
                        className="placeholder-card glass-panel"
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="pill-badge placeholder-badge">
                            <span>Under Construction</span>
                        </div>
                        <h1 className="placeholder-title">
                            {pageTitle}
                        </h1>
                        <p className="placeholder-subtitle">
                            We are currently building this section to offer you the most premium and competitive services. Please check back soon!
                        </p>

                        <Link to="/" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '2rem' }}>
                            <ArrowLeft size={18} /> Return Home
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default PlaceholderPage;
