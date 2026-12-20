import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaneTakeoff, PlaneLanding, Users, ArrowRight, CheckCircle2, Loader2, Plane, MapPin } from 'lucide-react';
import { AIRPORTS } from './airports';

const FlightForm = () => {
    const [step, setStep] = useState(1);
    const [flightType, setFlightType] = useState('international');
    const [userCountry, setUserCountry] = useState('IN'); // Dynamic fallback ISO code
    const [passengers, setPassengers] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Form Data State
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        departureDate: '',
        returnDate: '',
        fullName: '',
        email: '',
        phone: ''
    });

    // Auto-complete Search States
    const [searchOrigin, setSearchOrigin] = useState('');
    const [searchDest, setSearchDest] = useState('');
    const [showOriginList, setShowOriginList] = useState(false);
    const [showDestList, setShowDestList] = useState(false);

    // Refs for clicking outside
    const originRef = useRef(null);
    const destRef = useRef(null);

    useEffect(() => {
        // Dynamically detect user's physical country for Domestic sorting
        fetch('https://ipapi.co/json/')
            .then(res => res.json())
            .then(data => {
                // We use data.country (ISO code) since airports.json uses 2-letter codes.
                if (data && data.country) {
                    setUserCountry(data.country);
                }
            })
            .catch(err => console.error("Could not fetch geolocation.", err));

        const handleClickOutside = (event) => {
            if (originRef.current && !originRef.current.contains(event.target)) setShowOriginList(false);
            if (destRef.current && !destRef.current.contains(event.target)) setShowDestList(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = (e) => {
        e.preventDefault();
        // Validation for step 1
        if (!formData.origin || !formData.destination) {
            alert("Please enter both Origin and Destination cities.");
            return;
        }
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Strict Email Validation (Requires @ and domain)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert("Please enter a valid email address (e.g., name@example.com).");
            return;
        }

        // 2. Strict Phone Validation (Numbers, optional +, spaces, dashes, 10-15 chars)
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (!phoneRegex.test(formData.phone)) {
            alert("Please enter a valid mobile number (10-15 digits).");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: "NEW FLIGHT BOOKING LEAD",
                    from_name: formData.fullName,
                    email: formData.email,
                    message: `Flight Booking Request:\n\nType: ${flightType}\nPassengers: ${passengers}\nOrigin: ${formData.origin}\nDestination: ${formData.destination}\nDeparture: ${formData.departureDate}\nReturn: ${formData.returnDate || 'One Way'}\n\nClient Contact:\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}`,
                    botcheck: e.target.botcheck ? e.target.botcheck.checked : false
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                setIsSuccess(true);
            } else {
                console.error("Form submission failed");
                setIsSubmitting(false);
                alert("Submission Failed. Please try again or contact support at 8884488806.");
            }
        } catch (error) {
            console.error("Submission error", error);
            setIsSubmitting(false);
            alert("Submission Failed. Please try again or contact support at 8884488806.");
        }
    };

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <div className="at-flight-form-widget glass-panel">
            {/* Header / Progress */}
            <div className="at-flight-form-header">
                <h3>Book Your Flight</h3>
                {!isSuccess && (
                    <div className="at-flight-steps">
                        <div className={`at-step-dot ${step >= 1 ? 'active' : ''}`} />
                        <div className={`at-step-line ${step === 2 ? 'active' : ''}`} />
                        <div className={`at-step-dot ${step === 2 ? 'active' : ''}`} />
                    </div>
                )}
            </div>

            {/* Success Overlay Modal */}
            <AnimatePresence>
                {isSuccess && (
                    <motion.div
                        className="at-flight-success-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="at-flight-success-modal glass-panel"
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            transition={{ type: "spring", bounce: 0.4 }}
                        >
                            <CheckCircle2 color="#10b981" size={80} strokeWidth={1} style={{ marginBottom: '1rem' }} />
                            <h2>Request Received!</h2>
                            <p>Our Meta Forex associate will get in touch with you shortly regarding your booking status and available itineraries.</p>
                            <button className="btn-secondary block-btn" onClick={() => { setStep(1); setIsSuccess(false); setFormData({ ...formData, origin: '', destination: '' }); setSearchOrigin(''); setSearchDest(''); }} aria-label="Book Another Flight">
                                Draft New Flight
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="at-flight-form-body">
                <AnimatePresence mode="wait" custom={step === 2 ? 1 : -1}>
                    {step === 1 && !isSuccess ? (
                        <motion.form
                            key="step1"
                            custom={1}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.4 }}
                            onSubmit={handleNext}
                        >
                            <div className="at-flight-type-toggle">
                                <button type="button" className={flightType === 'domestic' ? 'active' : ''} onClick={() => setFlightType('domestic')}>Domestic</button>
                                <button type="button" className={flightType === 'international' ? 'active' : ''} onClick={() => setFlightType('international')}>International</button>
                            </div>

                            <div className="at-form-group-row">
                                <div className="form-group at-autocomplete-group" ref={originRef}>
                                    <label><PlaneTakeoff size={14} /> Flying From</label>
                                    <input
                                        type="text"
                                        placeholder="City or Airport (e.g. BLR)"
                                        value={searchOrigin}
                                        onChange={(e) => {
                                            setSearchOrigin(e.target.value);
                                            setShowOriginList(true);
                                            handleChange({ target: { name: 'origin', value: e.target.value } });
                                        }}
                                        onFocus={() => setShowOriginList(true)}
                                        required
                                    />
                                    <AnimatePresence>
                                        {showOriginList && searchOrigin.length > 0 && (
                                            <motion.ul className="at-autocomplete-dropdown glass-panel" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                                                {AIRPORTS.filter(a => {
                                                    const matchesSearch = (a.city && a.city.toLowerCase().includes(searchOrigin.toLowerCase())) || (a.code && a.code.toLowerCase().includes(searchOrigin.toLowerCase()));
                                                    const matchesScope = flightType === 'domestic' ? a.country === userCountry : true;
                                                    return matchesSearch && matchesScope;
                                                }).slice(0, 50).map(airport => (
                                                    <li key={`orig-${airport.code}`} onClick={() => {
                                                        const val = `${airport.city} (${airport.code})`;
                                                        setSearchOrigin(val);
                                                        setFormData({ ...formData, origin: val });
                                                        setShowOriginList(false);
                                                    }}>
                                                        <MapPin size={14} style={{ flexShrink: 0, marginRight: '0.5rem', color: '#10b981' }} />
                                                        <div>
                                                            <strong>{airport.city}</strong> <span style={{ color: '#94a3b8' }}>{airport.code}</span>
                                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{airport.name}, {airport.country}</div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </motion.ul>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="form-group at-autocomplete-group" ref={destRef}>
                                    <label><PlaneLanding size={14} /> Flying To</label>
                                    <input
                                        type="text"
                                        placeholder="City or Airport (e.g. JFK)"
                                        value={searchDest}
                                        onChange={(e) => {
                                            setSearchDest(e.target.value);
                                            setShowDestList(true);
                                            handleChange({ target: { name: 'destination', value: e.target.value } });
                                        }}
                                        onFocus={() => setShowDestList(true)}
                                        required
                                    />
                                    <AnimatePresence>
                                        {showDestList && searchDest.length > 0 && (
                                            <motion.ul className="at-autocomplete-dropdown glass-panel" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                                                {AIRPORTS.filter(a => {
                                                    const matchesSearch = (a.city && a.city.toLowerCase().includes(searchDest.toLowerCase())) || (a.code && a.code.toLowerCase().includes(searchDest.toLowerCase()));
                                                    const matchesScope = flightType === 'domestic' ? a.country === userCountry : true;
                                                    return matchesSearch && matchesScope;
                                                }).slice(0, 50).map(airport => (
                                                    <li key={`dest-${airport.code}`} onClick={() => {
                                                        const val = `${airport.city} (${airport.code})`;
                                                        setSearchDest(val);
                                                        setFormData({ ...formData, destination: val });
                                                        setShowDestList(false);
                                                    }}>
                                                        <MapPin size={14} style={{ flexShrink: 0, marginRight: '0.5rem', color: '#3b82f6' }} />
                                                        <div>
                                                            <strong>{airport.city}</strong> <span style={{ color: '#94a3b8' }}>{airport.code}</span>
                                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{airport.name}, {airport.country}</div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </motion.ul>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            <div className="at-form-group-row dates-row">
                                <div className="form-group">
                                    <label>Departure Date</label>
                                    <input type="date" name="departureDate" required value={formData.departureDate} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Return Date <span style={{ opacity: 0.5, fontSize: '0.8rem' }}>(Optional)</span></label>
                                    <input type="date" name="returnDate" value={formData.returnDate} min={formData.departureDate} onChange={handleChange} />
                                </div>
                            </div>

                            <div className="form-group passenger-group">
                                <label><Users size={14} /> Passengers</label>
                                <div className="at-counter-widget">
                                    <button type="button" onClick={() => setPassengers(Math.max(1, passengers - 1))} aria-label="Decrease passenger count">-</button>
                                    <span>{passengers}</span>
                                    <button type="button" onClick={() => setPassengers(passengers + 1)} aria-label="Increase passenger count">+</button>
                                </div>
                            </div>

                            <button type="submit" className="btn-primary block-btn at-flight-next-btn">
                                Continuing to Details <ArrowRight size={18} />
                            </button>
                        </motion.form>

                    ) : step === 2 && !isSuccess ? (
                        <motion.form
                            key="step2"
                            custom={1}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.4 }}
                            onSubmit={handleSubmit}
                        >
                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" name="fullName" placeholder="Primary Passenger Name" required value={formData.fullName} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" name="email" placeholder="Itinerary Delivery Address" required value={formData.email} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label>Mobile Number</label>
                                <input type="tel" name="phone" placeholder="Contact number for booking agent" required value={formData.phone} onChange={handleChange} />
                            </div>

                            <div className="at-step2-actions">
                                <button type="button" className="btn-secondary" onClick={() => setStep(1)}>Back</button>
                                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <>Processing <Loader2 size={18} className="at-spin-icon" /></>
                                    ) : (
                                        <>Book Flight <Plane size={18} /></>
                                    )}
                                </button>
                            </div>
                        </motion.form>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default FlightForm;
