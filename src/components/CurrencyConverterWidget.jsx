import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, ChevronDown, Check, X, Send, Lock, ArrowLeft, Mail, Phone, User, CheckCircle } from 'lucide-react';
import './CurrencyConverterWidget.css';
import { getReferenceRates } from '../services/rates';

const CURRENCIES = [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬' },
    { code: 'THB', symbol: '฿', name: 'Thai Baht', flag: '🇹🇭' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
];

const CurrencyConverterWidget = () => {
    // Calculator States
    const [sendCurr, setSendCurr] = useState(CURRENCIES[0]);
    const [getCurr, setGetCurr] = useState(CURRENCIES[1]);
    const [sendAmount, setSendAmount] = useState('1000');
    const [getAmount, setGetAmount] = useState('0.00');
    
    // Core Data
    const [rates, setRates] = useState({});
    const [isLoadingRates, setIsLoadingRates] = useState(true);
    
    // UI Flow States
    const [step, setStep] = useState(1); // 1 = Calc, 2 = Form
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [dropdownTarget, setDropdownTarget] = useState('send'); // 'send' or 'get'

    const widgetRef = useRef(null);

    // Form States
    const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    // Effect: Scroll into view when switching to form step
    useEffect(() => {
        if (step === 2 && widgetRef.current) {
            widgetRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [step]);

    const [rateMeta, setRateMeta] = useState(null);
    const [ratesUnavailable, setRatesUnavailable] = useState(false);
    useEffect(() => {
        let cancelled = false;
        getReferenceRates()
            .then((data) => { if (!cancelled) { setRates(data.rates); setRateMeta(data); } })
            .catch(() => { if (!cancelled) { setRateMeta(null); setRatesUnavailable(true); } })
            .finally(() => { if (!cancelled) setIsLoadingRates(false); });
        return () => { cancelled = true; };
    }, []);

    // Effect: Calculate when inputs or rates change
    useEffect(() => {
        if (!isLoadingRates && rates[sendCurr.code] && rates[getCurr.code]) {
            // Conversion math: (Amount / SendRateToUSD) * GetRateToUSD
            // Example: send 1000 INR -> USD -> EUR
            const parsed = parseFloat(sendAmount);
            if (!Number.isFinite(parsed) || parsed <= 0) { setGetAmount('0.00'); return; }
            const amountInUSD = parsed / rates[sendCurr.code];
            const finalAmount = amountInUSD * rates[getCurr.code];
            
            // Add a small 1.5% margin simulation if dealing with foreign currencies, unless it's pure logic
            // For pure accuracy as per screenshot:
            setGetAmount(isNaN(finalAmount) ? '0.00' : finalAmount.toFixed(2));
        }
    }, [sendAmount, sendCurr, getCurr, rates, isLoadingRates]);

    // Derived Rate String
    const getRateString = () => {
        if (ratesUnavailable) return 'Reference rates are unavailable right now. WhatsApp +91 98453 57630 for a dealing quote.';
        if (isLoadingRates || !rates[sendCurr.code]) return 'Loading reference rate...';
        const singleUnitInUSD = 1 / rates[sendCurr.code];
        const singleUnitConverted = singleUnitInUSD * rates[getCurr.code];
        return `1 ${sendCurr.code} = ${singleUnitConverted.toFixed(4)} ${getCurr.code}`;
    };

    const handleSwap = () => {
        setSendCurr(getCurr);
        setGetCurr(sendCurr);
        // We'll keep send amount static and let effect update the getAmount
    };

    const openDropdown = (target) => {
        setDropdownTarget(target);
        setIsDropdownOpen(true);
    };

    const selectCurrency = (curr) => {
        if (dropdownTarget === 'send') {
            if (curr.code === getCurr.code) handleSwap();
            else setSendCurr(curr);
        } else {
            if (curr.code === sendCurr.code) handleSwap();
            else setGetCurr(curr);
        }
        setIsDropdownOpen(false);
    };

    // Handle Form Submit
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            access_key: "29089452-23e8-4631-8a88-b482d844240e",
            subject: `New Rate Quote Request from ${formData.name}`,
            from_name: "Meta Forex Calculator",
            message: `User specifically requested a rate via the Exchange Calculator!\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nExchange Details:\nWanting to send: ${sendAmount} ${sendCurr.code}\nExpecting to get: ${getAmount} ${getCurr.code}\nIndicative rate: ${getRateString()}`,
            ...formData
        };

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(payload)
            });

            const result = await response.json().catch(() => ({}));
            if (response.ok && result.success) {
                setSubmitSuccess(true);
                // Reset after 3 seconds
                setTimeout(() => {
                    setStep(1);
                    setSubmitSuccess(false);
                    setFormData({ name: '', phone: '', email: '' });
                }, 3500);
            } else {
                console.error("Form submission failed.");
                alert('Could not send. Please WhatsApp +91 98453 57630 or call us. Your details are still on this form.');
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert('Could not send. Please WhatsApp +91 98453 57630.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="currency-converter-widget" ref={widgetRef}>
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="calculator"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="ccx-header">
                            <h3>Currency Converter</h3>
                            <div className="live-rate-badge">
                                <span className="live-dot" /> Reference Rate
                            </div>
                        </div>

                        {rateMeta && (
                            <p className="ccx-rate-note">
                                Indicative reference rate{rateMeta.stale ? ' (last saved)' : ''}. Final dealing rate confirmed by Meta Forex.{' '}
                                <a href={rateMeta.sourceUrl} target="_blank" rel="noopener noreferrer">
                                    {rateMeta.source === 'ExchangeRate-API' ? 'Rates By Exchange Rate API' : `Rates: ${rateMeta.source}`}
                                </a>
                            </p>
                        )}
                        {/* Send Group */}
                        <div className="ccx-field-group">
                            <label className="ccx-label" htmlFor="ccx-send-amount">You Send</label>
                            <div className="ccx-input-row">
                                <button type="button" className="ccx-currency-selector" aria-label={`Send currency: ${sendCurr.code}. Change currency`} onClick={() => openDropdown('send')}>
                                    {sendCurr.code} <ChevronDown size={16} />
                                </button>
                                <div className="ccx-value-display">
                                    <span className="ccx-symbol">{sendCurr.symbol}</span>
                                    <input
                                        id="ccx-send-amount"
                                        type="number"
                                        inputMode="decimal"
                                        className="ccx-input"
                                        value={sendAmount}
                                        onChange={(e) => setSendAmount(e.target.value)}
                                        min="0"
                                        aria-describedby="ccx-rate-note"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Middle Swap Button */}
                        <div className="ccx-swap-container">
                            <button className="ccx-swap-btn" onClick={handleSwap} aria-label="Swap currencies">
                                <ArrowRightLeft size={18} style={{ transform: 'rotate(90deg)' }} />
                            </button>
                        </div>

                        {/* Get Group */}
                        <div className="ccx-field-group">
                            <label className="ccx-label" htmlFor="ccx-get-amount">You Get (indicative)</label>
                            <div className="ccx-input-row">
                                <button type="button" className="ccx-currency-selector" aria-label={`Receive currency: ${getCurr.code}. Change currency`} onClick={() => openDropdown('get')}>
                                    {getCurr.code} <ChevronDown size={16} />
                                </button>
                                <div className="ccx-value-display">
                                    <span className="ccx-symbol">{getCurr.symbol}</span>
                                    {/* This input is purely visual/readonly as per conventional calculators */}
                                    <input
                                        id="ccx-get-amount"
                                        type="text"
                                        className="ccx-input"
                                        value={getAmount}
                                        readOnly
                                        aria-label={`Indicative amount you get in ${getCurr.code}`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="ccx-rate-display" id="ccx-rate-note" role="status">
                            {getRateString()}
                        </div>

                        <button className="btn-primary ccx-btn-block" disabled={ratesUnavailable || !(parseFloat(sendAmount) > 0)} onClick={() => setStep(2)}>
                            Get Dealing Quote
                        </button>
                        {ratesUnavailable && (
                            <p className="ccx-footer-note" role="alert">
                                Reference rates could not be loaded. Please WhatsApp +91 98453 57630 for a dealing quote.
                            </p>
                        )}
                        
                        <div className="ccx-footer-note">
                            * Indicative reference rate. Confirm the dealing rate with Meta Forex.
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="ccx-form-step"
                    >
                        {submitSuccess ? (
                            <div className="ccx-success-msg">
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                                    <CheckCircle size={64} color="#10b981" />
                                </motion.div>
                                <h3>Enquiry Sent</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>We will contact you to confirm the dealing rate for {sendAmount} {sendCurr.code}. No exchange has been booked yet.</p>
                            </div>
                        ) : (
                            <>
                                <div className="ccx-header" style={{ marginBottom: '1rem' }}>
                                    <h3>Request a Dealing Quote</h3>
                                    <button className="ccx-back-btn" onClick={() => setStep(1)}>
                                        <ArrowLeft size={16} /> Edit
                                    </button>
                                </div>
                                
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                    Indicative amount: <strong>{getCurr.symbol}{getAmount}</strong> for {sendCurr.symbol}{sendAmount}. This is not a rate lock. We will confirm the dealing rate, fees and documents before any transaction.
                                </p>

                                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <input aria-label="Botcheck" type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                    <div className="ccx-form-group">
                                        <label className="ccx-label">Full Name</label>
                                        <div style={{ position: 'relative' }}>
                                            <User size={18} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
                                            <input aria-label="Full name" 
                                                type="text" 
                                                className="ccx-form-input" 
                                                style={{ paddingLeft: '2.5rem', width: '100%' }}
                                                required 
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <div className="ccx-form-group">
                                        <label className="ccx-label">Phone Number</label>
                                        <div style={{ position: 'relative' }}>
                                            <Phone size={18} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
                                            <input aria-label="Phone number" 
                                                type="tel" 
                                                className="ccx-form-input" 
                                                style={{ paddingLeft: '2.5rem', width: '100%' }}
                                                required 
                                                placeholder="+91 98765 43210" pattern="[+0-9][0-9\s-]{9,14}" title="Enter a valid phone number with at least 10 digits"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <div className="ccx-form-group">
                                        <label className="ccx-label">Email Address</label>
                                        <div style={{ position: 'relative' }}>
                                            <Mail size={18} style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
                                            <input aria-label="Email address" 
                                                type="email" 
                                                className="ccx-form-input" 
                                                style={{ paddingLeft: '2.5rem', width: '100%' }}
                                                required 
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="btn-primary ccx-btn-block" style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }} disabled={isSubmitting}>
                                        {isSubmitting ? 'Sending...' : <><Lock size={18} /> Request Quote</>}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Dropdown Overlay */}
            <AnimatePresence>
                {isDropdownOpen && (
                    <motion.div 
                        className="ccx-dropdown-overlay"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <div className="ccx-dropdown-header">
                            <h3>Select Currency</h3>
                            <button aria-label="Close currency list" onClick={() => setIsDropdownOpen(false)} style={{ color: 'white' }}><X size={24} /></button>
                        </div>
                        <div className="ccx-dropdown-list">
                            {CURRENCIES.map(curr => (
                                <button
                                    type="button"
                                    key={curr.code}
                                    className="ccx-dropdown-item"
                                    onClick={() => selectCurrency(curr)}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                        <span style={{ fontSize: '1.5rem' }}>{curr.flag}</span>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{curr.code}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{curr.name}</div>
                                        </div>
                                    </div>
                                    {(dropdownTarget === 'send' ? sendCurr.code : getCurr.code) === curr.code && (
                                        <Check size={20} color="var(--accent)" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CurrencyConverterWidget;
