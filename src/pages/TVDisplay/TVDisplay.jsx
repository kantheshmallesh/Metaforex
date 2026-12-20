import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Settings, X, Globe2, ShieldCheck, Plane, Check } from 'lucide-react';
import ParticleWave from '../../components/ParticleWave';
import '../../components/Stars.css';
import './TVDisplay.css';

import logoText from '../../assets/logo-text.png';
import logoIcon from '../../assets/logo-icon.png';

const CURRENCY_DICTIONARY = [
    { code: "USD", name: "US Dollar", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", flag: "🇬🇧" },
    { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
    { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
    { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
    { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
    { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
    { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
    { code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿" }
];

const ADS = [
    {
        icon: ShieldCheck,
        title: "RBI Authorized FFMC",
        desc: "Trust your foreign exchange with a fully licensed, compliant, and transparent partner."
    },
    {
        icon: TrendingUp,
        title: "Zero Markup Forex Cards",
        desc: "Travel the globe and tap-to-pay seamlessly without hidden cross-currency conversion fees."
    },
    {
        icon: Globe2,
        title: "Lightning Fast Remittance",
        desc: "Paying university fees abroad? Secure Telegraphic Transfers cleared internationally in 24-48 hours."
    },
    {
        icon: Plane,
        title: "Global Travel Visas",
        desc: "Expert tourist and work visa processing with complete embassy appointment tracking."
    }
];

const TVDisplay = () => {
    const [activeCurrencies, setActiveCurrencies] = useState(() => {
        const saved = localStorage.getItem('metaforex_tv_config');
        if (saved) return JSON.parse(saved);
        return CURRENCY_DICTIONARY.slice(0, 6).map(c => c.code);
    });

    const [rates, setRates] = useState({});
    const [lastUpdated, setLastUpdated] = useState("");
    const [showSettings, setShowSettings] = useState(false);
    const [adIndex, setAdIndex] = useState(0);

    useEffect(() => {
        document.body.classList.add('tv-mode');
        return () => document.body.classList.remove('tv-mode');
    }, []);

    useEffect(() => {
        const adInterval = setInterval(() => {
            setAdIndex(prev => (prev + 1) % ADS.length);
        }, 12000); // 12 second rotation
        return () => clearInterval(adInterval);
    }, []);

    useEffect(() => {
        const fetchRates = async () => {
            try {
                const response = await fetch('https://open.er-api.com/v6/latest/INR');
                const data = await response.json();

                if (data && data.rates) {
                    const flippedRates = {};
                    Object.keys(data.rates).forEach(currency => {
                        const trueRate = 1 / data.rates[currency];
                        flippedRates[currency] = {
                            buy: (trueRate * 0.985).toFixed(2),
                            sell: (trueRate * 1.015).toFixed(2)
                        };
                    });
                    setRates(flippedRates);

                    const now = new Date();
                    setLastUpdated(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
                }
            } catch (error) {
                console.error("TV Dashboard API Error:", error);
            }
        };

        fetchRates();
        const apiInterval = setInterval(fetchRates, 60000);
        return () => clearInterval(apiInterval);
    }, []);

    const toggleCurrency = (code) => {
        setActiveCurrencies(prev => {
            let updated;
            if (prev.includes(code)) {
                updated = prev.filter(c => c !== code);
            } else {
                updated = [...prev, code];
            }
            localStorage.setItem('metaforex_tv_config', JSON.stringify(updated));
            return updated;
        });
    };

    const displayList = CURRENCY_DICTIONARY.filter(c => activeCurrencies.includes(c.code));

    // Compute Left and Right side ads
    const leftAd = ADS[adIndex];
    const rightAd = ADS[(adIndex + 1) % ADS.length];

    const LeftIcon = leftAd.icon;
    const RightIcon = rightAd.icon;

    return (
        <div className="tv-dashboard">
            <div className="tv-bg-glow" />
            <ParticleWave />
            <div className="stars-background" />

            {/* Mega Header */}
            <div className="tv-header-stack">
                <div className="tv-logo-mega">
                    <img src={logoIcon} alt="Meta Forex Icon" className="tv-icon-mega" />
                    <img src={logoText} alt="Meta Forex Text" className="tv-text-mega" />
                </div>
                {lastUpdated && (
                    <div className="tv-time-badge">
                        <span className="live-dot" style={{ width: 12, height: 12, background: '#10b981', borderRadius: '50%', boxShadow: '0 0 15px #10b981' }}></span>
                        LIVE MARKET • {lastUpdated}
                    </div>
                )}
            </div>

            {/* 3-Column Marketing Grid */}
            <div className="tv-content-grid">

                {/* Left Billboard */}
                <div className="tv-side-ad glass-panel">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`L-${adIndex}`}
                            className="tv-ad-content"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="tv-ad-radial-glow" />
                            <LeftIcon size={100} className="tv-ad-hero-icon" strokeWidth={1.5} />
                            <h2 className="tv-ad-hero-title">{leftAd.title}</h2>
                            <p className="tv-ad-hero-desc">{leftAd.desc}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Center Live Rates Board */}
                <div className="tv-center-rates glass-panel">
                    <table className="tv-table">
                        <thead>
                            <tr>
                                <th>Currency</th>
                                <th className="right-align">We Buy (INR)</th>
                                <th className="right-align">We Sell (INR)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayList.map((curr, idx) => (
                                <motion.tr
                                    key={curr.code}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                >
                                    <td>
                                        <div className="tv-currency-cell">
                                            <span className="tv-flag">{curr.flag}</span>
                                            <div>
                                                <div className="tv-code">{curr.code}</div>
                                                <div className="tv-currency-name">{curr.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="right-align tv-buy-rate">
                                        {rates[curr.code] ? `₹ ${rates[curr.code].buy}` : 'Loading...'}
                                    </td>
                                    <td className="right-align tv-sell-rate">
                                        {rates[curr.code] ? `₹ ${rates[curr.code].sell}` : 'Loading...'}
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Right Billboard */}
                <div className="tv-side-ad glass-panel">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`R-${adIndex}`}
                            className="tv-ad-content"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="tv-ad-radial-glow" />
                            <RightIcon size={100} className="tv-ad-hero-icon" strokeWidth={1.5} />
                            <h2 className="tv-ad-hero-title">{rightAd.title}</h2>
                            <p className="tv-ad-hero-desc">{rightAd.desc}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>

            {/* Bottom Marketing Ticker */}
            <div className="tv-bottom-ticker glass-panel">
                <div className="tv-ticker-track">
                    <span className="tv-ticker-text">BEST EXCHANGE RATES IN BENGALURU • RBI AUTHORIZED FFMC • ZERO MARKUP FOREX CARDS • INSTANT TELEGRAPHIC TRANSFERS • WHOLESALE CURRENCIES • TRAVEL INSURANCE • VISA SERVICES • CERTIFICATE ATTESTATION • </span>
                    <span className="tv-ticker-text">BEST EXCHANGE RATES IN BENGALURU • RBI AUTHORIZED FFMC • ZERO MARKUP FOREX CARDS • INSTANT TELEGRAPHIC TRANSFERS • WHOLESALE CURRENCIES • TRAVEL INSURANCE • VISA SERVICES • CERTIFICATE ATTESTATION • </span>
                </div>
            </div>

            {/* Hidden Config Button (Bottom Right Corner) */}
            <button className="tv-settings-btn" onClick={() => setShowSettings(true)}>
                <Settings size={32} />
            </button>

            {/* Settings Modal (Overlay) */}
            <AnimatePresence>
                {showSettings && (
                    <motion.div
                        className="tv-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="tv-settings-modal glass-panel"
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                        >
                            <div className="tv-modal-header">
                                <h3>Dashboard Configuration</h3>
                                <button onClick={() => setShowSettings(false)} className="tv-close-btn"><X size={32} /></button>
                            </div>
                            <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '1.2rem' }}>Select which currencies to display on the live board.</p>

                            <div className="tv-currency-grid">
                                {CURRENCY_DICTIONARY.map(curr => {
                                    const isActive = activeCurrencies.includes(curr.code);
                                    return (
                                        <button
                                            key={curr.code}
                                            onClick={() => toggleCurrency(curr.code)}
                                            className={`tv-currency-toggle ${isActive ? 'active' : ''}`}
                                        >
                                            <span style={{ fontSize: '2rem' }}>{curr.flag}</span>
                                            <span style={{ fontWeight: 600, fontSize: '1.5rem' }}>{curr.code}</span>
                                            {isActive && <Check size={24} style={{ marginLeft: 'auto' }} />}
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TVDisplay;
