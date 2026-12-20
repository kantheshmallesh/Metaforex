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
        { name: "Inward & Outward Remittance", path: "/forex/remittance", icon: <ArrowRightLeft size={16} /> }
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

    const handleAlertSubmit = async (e) => {
        e.preventDefault();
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
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                console.log("Web3Forms successfully submitted.");
            } else {
                console.error("Web3Forms returned an error.");
            }

            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                setIsAlertModalOpen(false);
                setAlertForm({ name: '', phone: '', currency: '' });
            }, 3000);

        } catch (error) {
            console.error("Error submitting rate alert:", error);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                setIsAlertModalOpen(false);
                setAlertForm({ name: '', phone: '', currency: '' });
            }, 3000);
        } finally {
            setIsSending(false);
        }
    };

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
                                <h4 className="dropdown-header">
                                    <TrendingUp size={14} /> Forex
                                </h4>
                                {financialServices.map((service, idx) => (
                                    <Link key={`finance-${idx}`} to={service.path} className="dropdown-item">
                                        <span className="dropdown-icon">{service.icon}</span>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>

                            {/* Travel Column */}
                            <div className="dropdown-column">
                                <h4 className="dropdown-header">
                                    <Globe size={14} /> Travel
                                </h4>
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
                                <h4 className="dropdown-header">
                                    <FileText size={14} /> Documentation
                                </h4>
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
                <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="mobile-menu-drawer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="mobile-drawer-content">
                            <Link to="/" className="mobile-drawer-link" onClick={() => setIsMenuOpen(false)}>Home</Link>

                            {/* Forex Section */}
                            <div className="mobile-drawer-section">
                                <h4 className="mobile-drawer-header">
                                    <TrendingUp size={16} /> Forex
                                </h4>
                                {financialServices.map((service, idx) => (
                                    <Link key={`m-fin-${idx}`} to={service.path} className="mobile-drawer-item" onClick={() => setIsMenuOpen(false)}>
                                        {service.name}
                                    </Link>
                                ))}
                            </div>

                            {/* Travel Section */}
                            <div className="mobile-drawer-section">
                                <h4 className="mobile-drawer-header">
                                    <Globe size={16} /> Travel
                                </h4>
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
                                <h4 className="mobile-drawer-header">
                                    <FileText size={16} /> Documentation
                                </h4>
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
                            className="modal-container"
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        >
                            <button className="modal-close" onClick={() => setIsAlertModalOpen(false)}>
                                <X size={24} />
                            </button>

                            {isSuccess ? (
                                <div className="modal-success">
                                    <CheckCircle size={64} color="#10b981" />
                                    <h3>Alert Hooked!</h3>
                                    <p>Our experts will text or call you on <b>{alertForm.phone}</b> the moment {alertForm.currency} hits your target rate.</p>
                                </div>
                            ) : (
                                <form className="modal-form" onSubmit={handleAlertSubmit}>
                                    <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                    <h2>Set Rate Alert</h2>
                                    <p>Get notified instantly when your target currency hits the optimal exchange rate.</p>

                                    <div className="form-group">
                                        <div className="input-icon-wrapper">
                                            <User size={18} />
                                            <input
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
                                            <input
                                                type="tel"
                                                placeholder="Phone Number"
                                                required
                                                value={alertForm.phone}
                                                onChange={e => setAlertForm({ ...alertForm, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <div className="input-icon-wrapper">
                                            <Globe size={18} />
                                            <input
                                                type="text"
                                                placeholder="Target Currency (e.g. USD, EUR)"
                                                required
                                                value={alertForm.currency}
                                                onChange={e => setAlertForm({ ...alertForm, currency: e.target.value })}
                                            />
                                        </div>
                                    </div>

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
