import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Settings, X, Globe2, ShieldCheck, Plane, Check } from 'lucide-react';
import ParticleWave from '../../components/ParticleWave';
import '../../components/Stars.css';
import './TVDisplay.css';
import { getReferenceRates, inrPerUnit } from '../../services/rates';
import { Helmet } from 'react-helmet-async';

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
        title: "Currency exchange and travel services",
        desc: "Currency exchange, forex cards, remittance and travel services in Basavanagudi, Bengaluru. Confirm the dealing rate at the counter."
    },
    {
        icon: TrendingUp,
        title: "Multi-Currency Forex Cards",
        desc: "Ask us to explain card fees, load rates and ATM charges before you travel."
    },
    {
        icon: Globe2,
        title: "Outward Remittance",
        desc: "Paying university fees abroad? Ask us for documents, charges and the expected timeline."
    },
    {
        icon: Plane,
        title: "Global Travel Visas",
        desc: "Visa document guidance and application support. Approval is decided by the consulate."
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

    const [rateMeta, setRateMeta] = useState(null);
    const [ratesUnavailable, setRatesUnavailable] = useState(false);
    useEffect(() => {
        let cancelled = false;
        const fetchRates = async () => {
            try {
                const data = await getReferenceRates();
                if (cancelled) return;
                const byCode = {};
                CURRENCY_DICTIONARY.forEach(({ code }) => {
                    const per = inrPerUnit(data.rates, code);
                    if (per) byCode[code] = per.toFixed(2);
                });
                setRates(byCode);
                setRateMeta(data);
                setRatesUnavailable(false);
                setLastUpdated(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
            } catch {
                if (!cancelled) setRatesUnavailable(true);
            }
        };
        fetchRates();
        // Reference APIs update about once a day and rates are cached for
        // 6 hours, so polling every minute only adds noise.
        const apiInterval = setInterval(fetchRates, 30 * 60 * 1000);
        return () => { cancelled = true; clearInterval(apiInterval); };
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
            <Helmet>
                <title>Meta Forex Reference Rates</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="tv-bg-glow" />
            <ParticleWave />
            <div className="stars-background" />

            {/* Mega Header */}
            <div className="tv-header-stack">
                <h1 className="sr-only">Meta Forex reference rates</h1>
                <div className="tv-logo-mega">
                    <img src={logoIcon} alt="Meta Forex Icon" className="tv-icon-mega" />
                    <img src={logoText} alt="Meta Forex Text" className="tv-text-mega" />
                </div>
                {lastUpdated && (
                    <div className="tv-time-badge">
                        <span className="live-dot" style={{ width: 12, height: 12, background: '#10b981', borderRadius: '50%', boxShadow: '0 0 15px #10b981' }}></span>
                        REFERENCE RATES{rateMeta?.stale ? " (LAST SAVED)" : ""} • {lastUpdated}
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

                {/* Center Reference Rates Board */}
                <div className="tv-center-rates glass-panel">
                    <table className="tv-table">
                        <thead>
                            <tr>
                                <th>Currency</th>
                                <th className="right-align">Reference (INR)</th>
                                <th className="right-align">Confirm at Counter</th>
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
                                        {rates[curr.code] ? `₹ ${rates[curr.code]}` : (ratesUnavailable ? 'Unavailable' : 'Loading...')}
                                    </td>
                                    <td className="right-align tv-sell-rate">
                                        Ask at counter
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    <p style={{ padding: '0.75rem 1rem', fontSize: '0.95rem', opacity: 0.85 }}>
                        Indicative reference rates only{rateMeta?.stale ? ' (last saved)' : ''}. Final dealing rate confirmed at the counter.
                        {rateMeta && <> {rateMeta.source === 'ExchangeRate-API' ? 'Rates By Exchange Rate API.' : `Rates: ${rateMeta.source}.`}</>}
                        {ratesUnavailable && ' Reference rates are unavailable right now. Please ask at the counter.'}
                    </p>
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
                    <span className="tv-ticker-text">CURRENCY EXCHANGE IN BENGALURU • FOREX CARDS • TRANSPARENT PRICING • OUTWARD REMITTANCE • CONFIRM YOUR DEALING RATE • TRAVEL INSURANCE • VISA SERVICES • CERTIFICATE ATTESTATION • </span>
                    <span className="tv-ticker-text">CURRENCY EXCHANGE IN BENGALURU • FOREX CARDS • TRANSPARENT PRICING • OUTWARD REMITTANCE • CONFIRM YOUR DEALING RATE • TRAVEL INSURANCE • VISA SERVICES • CERTIFICATE ATTESTATION • </span>
                </div>
            </div>

            {/* Hidden Config Button (Bottom Right Corner) */}
            <button className="tv-settings-btn" aria-label="Open rate board settings" onClick={() => setShowSettings(true)}>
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
                                <button aria-label="Close settings" onClick={() => setShowSettings(false)} className="tv-close-btn"><X size={32} /></button>
                            </div>
                            <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '1.2rem' }}>Select which currencies to display on the reference rate board.</p>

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
