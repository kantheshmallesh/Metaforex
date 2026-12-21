import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoText from '../assets/logo-text.png';
import logoIcon from '../assets/logo-icon.png';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu, ChevronDown, X, Globe, Phone, User, CheckCircle,
    PlaneTakeoff, Map, Shield, FileText, FileSearch,
    TrendingUp, CreditCard, ArrowRightLeft
} from 'lucide-react';

import './Navigation.css';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Rate Alert Modal State
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [alertForm, setAlertForm] = useState({ name: '', phone: '', currency: '' });
    const [isSending, setIsSending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const financialServices = [
        { name: "Foreign Exchange", path: "/forex/exchange", icon: <TrendingUp size={16} /> },
        { name: "Forex Cards", path: "/forex/cards", icon: <CreditCard size={16} /> },
        { name: "Outward Remittance", path: "/forex/remittance", icon: <ArrowRightLeft size={16} /> }
    ];

    const travelServices = [
        { name: "Air Ticketing", path: "/travel/air-ticketing", icon: <PlaneTakeoff size={16} /> },
        { name: "Global Tours & Packages", path: "https://payanatrails.com/", icon: <Map size={16} /> },
        { name: "Travel Insurance", path: "/travel/insurance", icon: <Shield size={16} /> }
    ];

    const documentationServices = [
        { name: "Passport Assistance", path: "/travel/passport", icon: <FileText size={16} /> },
        { name: "Visa Assistance", path: "/travel/visa", icon: <Globe size={16} /> },
        { name: "Certificate Attestation", path: "/travel/attestation", icon: <FileSearch size={16} /> }
    ];

    const [alertError, setAlertError] = useState('');
    const handleAlertSubmit = async (e) => {
        e.preventDefault();
        if (!/^[+0-9][0-9\s-]{9,14}$/.test(alertForm.phone.trim())) {
            setAlertError('Please enter a valid phone number with at least 10 digits.');
            return;
        }
        setAlertError('');
        setIsSending(true);
        const payload = {
            access_key: "f7a63d91-cd54-4690-aad4-878f14112e75",
            subject: `New Rate Alert Request from ${alertForm.name}`,
            from_name: "Meta Forex Rate Alerts",
            message: `Rate Alert Request Details:\n\nName: ${alertForm.name}\nPhone: ${alertForm.phone}\nRequested Currency: ${alertForm.currency}`,
            ...alertForm
        };
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(payload)
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || !result.success) throw new Error('Submission rejected');
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                setIsAlertModalOpen(false);
                setAlertForm({ name: '', phone: '', currency: '' });
            }, 3500);
        } catch (error) {
            console.error("Error submitting rate alert:", error);
            setAlertError('Could not send. Please WhatsApp +91 98453 57630 or call us. Your details are still on this form.');
        } finally {
            setIsSending(false);
        }
    };

    useEffect(() => {
        if (!isAlertModalOpen) return;
        const onKey = (e) => { if (e.key === 'Escape') setIsAlertModalOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isAlertModalOpen]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <Link to="/" className="logo-container">
                    <img src={logoIcon} alt="Meta Forex Icon" className="nav-logo-icon" width="80" height="80" loading="eager" fetchpriority="high" />
                    <img src={logoText} alt="Meta Forex" className="nav-logo-text" width="190" height="48" loading="eager" />
                </Link>

                {/* Desktop Nav Links */}
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>

                    {/* Services Dropdown */}
                    <div className="nav-item-dropdown">
                        <Link to="/services" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            Services <ChevronDown size={14} />
                        </Link>
                        <div className="dropdown-menu">
                            {/* Forex Column */}
                            <div className="dropdown-column">
                                <p className="dropdown-header">
                                    <TrendingUp size={14} /> Forex
                                </p>
                                {financialServices.map((service, idx) => (
                                    <Link key={`finance-${idx}`} to={service.path} className="dropdown-item">
                                        <span className="dropdown-icon">{service.icon}</span>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>

                            {/* Travel Column */}
                            <div className="dropdown-column">
                                <p className="dropdown-header">
                                    <Globe size={14} /> Travel
                                </p>
                                {travelServices.map((service, idx) => (
                                    service.path.startsWith('http') ? (
                                        <a key={`travel-${idx}`} href={service.path} target="_blank" rel="noopener noreferrer" className="dropdown-item">
                                            <span className="dropdown-icon">{service.icon}</span>
                                            {service.name}
                                        </a>
                                    ) : (
                                        <Link key={`travel-${idx}`} to={service.path} className="dropdown-item">
                                            <span className="dropdown-icon">{service.icon}</span>
                                            {service.name}
                                        </Link>
                                    )
                                ))}
                            </div>

                            {/* Documentation Column */}
                            <div className="dropdown-column">
                                <p className="dropdown-header">
                                    <FileText size={14} /> Documentation
                                </p>
                                {documentationServices.map((service, idx) => (
                                    <Link key={`doc-${idx}`} to={service.path} className="dropdown-item">
                                        <span className="dropdown-icon">{service.icon}</span>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link to="/insights" className="nav-link">Insights</Link>
                    <Link to="/about" className="nav-link">About Us</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>

                    <button className="btn-primary" onClick={() => setIsAlertModalOpen(true)}>Get Rate Alert</button>
                </div>

                {/* Mobile Hamburger */}
                <button className="mobile-menu-btn" aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        id="mobile-menu"
                        className="mobile-menu-drawer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="mobile-drawer-content">
                            <Link to="/" className="mobile-drawer-link" onClick={() => setIsMenuOpen(false)}>Home</Link>

                            {/* Forex Section */}
                            <div className="mobile-drawer-section">
                                <p className="mobile-drawer-header">
                                    <TrendingUp size={16} /> Forex
                                </p>
                                {financialServices.map((service, idx) => (
                                    <Link key={`m-fin-${idx}`} to={service.path} className="mobile-drawer-item" onClick={() => setIsMenuOpen(false)}>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>

                            {/* Travel Section */}
                            <div className="mobile-drawer-section">
                                <p className="mobile-drawer-header">
                                    <Globe size={16} /> Travel
                                </p>
                                {travelServices.map((service, idx) => (
                                    service.path.startsWith('http') ? (
                                        <a key={`m-trv-${idx}`} href={service.path} target="_blank" rel="noopener noreferrer" className="mobile-drawer-item" onClick={() => setIsMenuOpen(false)}>
                                            {service.name}
                                        </a>
                                    ) : (
                                        <Link key={`m-trv-${idx}`} to={service.path} className="mobile-drawer-item" onClick={() => setIsMenuOpen(false)}>
                                            {service.name}
                                        </Link>
                                    )
                                ))}
                            </div>

                            {/* Documentation Section */}
                            <div className="mobile-drawer-section">
                                <p className="mobile-drawer-header">
                                    <FileText size={16} /> Documentation
                                </p>
                                {documentationServices.map((service, idx) => (
                                    <Link key={`m-doc-${idx}`} to={service.path} className="mobile-drawer-item" onClick={() => setIsMenuOpen(false)}>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>

                            <Link to="/insights" className="mobile-drawer-link" onClick={() => setIsMenuOpen(false)}>Insights</Link>
                            <Link to="/about" className="mobile-drawer-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                            <Link to="/contact" className="mobile-drawer-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>

                            <button className="btn-primary mobile-drawer-btn" onClick={() => { setIsMenuOpen(false); setIsAlertModalOpen(true); }}>
                                Get Rate Alert
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Rate Alert Modal */}
            <AnimatePresence>
                {isAlertModalOpen && (
                    <div className="modal-overlay">
                        <motion.div
                            className="modal-container" role="dialog" aria-modal="true" aria-label="Set a rate alert"
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        >
                            <button className="modal-close" aria-label="Close rate alert form" onClick={() => setIsAlertModalOpen(false)}>
                                <X size={24} />
                            </button>

                            {isSuccess ? (
                                <div className="modal-success">
                                    <CheckCircle size={64} color="#10b981" />
                                    <h3>Request Received</h3>
                                    <p>We will contact you on <b>{alertForm.phone}</b> about {alertForm.currency}. Rates change during the day, so please confirm the dealing rate before you transact.</p>
                                </div>
                            ) : (
                                <form className="modal-form" onSubmit={handleAlertSubmit}>
                                    <input aria-label="Botcheck" type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                    <h2>Set Rate Alert</h2>
                                    <p>Tell us the currency you need and we will contact you with the current dealing rate and documents required.</p>

                                    <div className="form-group">
                                        <div className="input-icon-wrapper">
                                            <User size={18} />
                                            <input aria-label="Full Name"
                                                type="text"
                                                placeholder="Full Name"
                                                required
                                                value={alertForm.name}
                                                onChange={e => setAlertForm({ ...alertForm, name: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <div className="input-icon-wrapper">
                                            <Phone size={18} />
                                            <input aria-label="Phone Number"
                                                type="tel"
                                                placeholder="Phone Number"
                                                pattern="[+0-9][0-9\s-]{9,14}"
                                                title="Enter a valid phone number with at least 10 digits"
                                                required
                                                value={alertForm.phone}
                                                onChange={e => setAlertForm({ ...alertForm, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <div className="input-icon-wrapper">
                                            <Globe size={18} />
                                            <input aria-label="Target Currency (e.g. USD, EUR)"
                                                type="text"
                                                placeholder="Target Currency (e.g. USD, EUR)"
                                                required
                                                value={alertForm.currency}
                                                onChange={e => setAlertForm({ ...alertForm, currency: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {alertError && <p role="alert" style={{ color: '#f87171', fontSize: '0.9rem' }}>{alertError}</p>}
                                    <button type="submit" className="btn-primary modal-submit" disabled={isSending}>
                                        {isSending ? 'Registering...' : 'Set Alert'}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navigation;
