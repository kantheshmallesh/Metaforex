import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getReferenceRates, inrPerUnit } from '../services/rates';
import './HeroGlobe.css';
import './Stars.css';
import ParticleWave from './ParticleWave';

const HeroGlobe = () => {
    const globeRef = useRef();
    const containerRef = useRef();
    const [countries, setCountries] = useState({ features: [] });
    const [hoverD, setHoverD] = useState();
    const [isHovering, setIsHovering] = useState(false); // Global tracking for user physical hovers
    const [exchangeRates, setExchangeRates] = useState({});
    const [Globe, setGlobe] = useState(null);
    useEffect(() => {
        let cancelled = false;
        const load = () => import('react-globe.gl').then((m) => { if (!cancelled) setGlobe(() => m.default); }).catch(() => {});
        const idle = window.requestIdleCallback ? window.requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 1200);
        return () => { cancelled = true; if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else clearTimeout(idle); };
    }, []);

    // ... fetch blocks ...

    useEffect(() => {
        // Load GeoJSON data for countries from local public folder for speed
        fetch(`${import.meta.env.BASE_URL}ne_110m_admin_0_countries.geojson`)
            .then(res => { if (!res.ok) throw new Error(`GeoJSON ${res.status}`); return res.json(); })
            .then(setCountries)
            .catch(() => setCountries({ features: [] }));

        getReferenceRates()
            .then((data) => {
                const byInr = {};
                Object.keys(data.rates).forEach((code) => {
                    const per = inrPerUnit(data.rates, code);
                    if (per) byInr[code] = 1 / per;
                });
                byInr.INR = 1;
                setExchangeRates(byInr);
            })
            .catch(() => setExchangeRates({}));
    }, []);

    useEffect(() => {
        // Auto-rotate logic - Pause if the user is hovering over a country
        if (globeRef.current) {
            globeRef.current.controls().autoRotate = true;
            globeRef.current.controls().autoRotateSpeed = isHovering ? 0 : 0.5; // Lock the globe for reading
            globeRef.current.controls().enableZoom = false; // Disable ThreeJS zoom
        }
    }, [isHovering, Globe]); // Reapply after deferred globe load and on hover

    // Dynamic Front-Facing Country Highlighter
    useEffect(() => {
        if (!countries.features.length || Object.keys(exchangeRates).length === 0) return;

        const trackableCountries = countries.features.filter(f => {
            const code = getCurrencyForCountry(f.properties.ISO_A2);
            return code && exchangeRates[code];
        });

        if (trackableCountries.length === 0) return;

        const interval = setInterval(() => {
            // ONLY execute camera vector locking if the user is NOT actively hovering with their mouse!
            if (!isHovering && globeRef.current) {
                // Get exactly where the camera is looking
                const pov = globeRef.current.pointOfView();
                if (!pov) return;

                // Find the country closest to the center of the screen
                let closestCountry = null;
                let minDistance = Infinity;

                trackableCountries.forEach(feature => {
                    let lat = 0;
                    let lng = 0;

                    // Use bounding box centroid if it exists
                    if (feature.bbox) {
                        lng = (feature.bbox[0] + feature.bbox[2]) / 2;
                        lat = (feature.bbox[1] + feature.bbox[3]) / 2;
                    } else if (feature.geometry && feature.geometry.coordinates) {
                        try {
                            lng = feature.geometry.coordinates[0][0][0];
                            lat = feature.geometry.coordinates[0][0][1];
                        } catch (e) {
                            return;
                        }
                    }

                    // Simple Euclidean distance approximation (sufficient for our tracking purposes)
                    const dLat = pov.lat - lat;

                    // Handle longitude wrap-around (very important since the earth spins)
                    let dLng = pov.lng - lng;
                    if (dLng > 180) dLng -= 360;
                    if (dLng < -180) dLng += 360;

                    const distance = Math.pow(dLat, 2) + Math.pow(dLng, 2);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestCountry = feature;
                    }
                });

                if (closestCountry) {
                    // Set the FULL feature object, not just properties, to access bbox in htmlElementsData
                    setHoverD(closestCountry);
                }
            }
        }, 2000); // Check every 2 seconds for a smoother handoff

        return () => clearInterval(interval);
    }, [countries, exchangeRates, isHovering]); // Add `isHovering` dep so the interval respects live physical interaction

    // Hard block the wheel event from reaching the canvas so the page can scroll normally
    useEffect(() => {
        const handleWheel = (e) => {
            // Stop the event from reaching the ThreeJS canvas, but let it bubble up for window scrolling
            e.stopPropagation();
        };

        const container = containerRef.current;
        if (container) {
            // Use passive: false to allow preventDefault if necessary, though stopPropagation is usually enough
            container.addEventListener('wheel', handleWheel, { passive: true });
        }

        return () => {
            if (container) {
                container.removeEventListener('wheel', handleWheel);
            }
        };
    }, []);

    const getCurrencyForCountry = (isoA2) => {
        const currencyMap = {
            'US': 'USD', 'GB': 'GBP', 'EU': 'EUR', 'JP': 'JPY', 'AU': 'AUD',
            'CA': 'CAD', 'CH': 'CHF', 'CN': 'CNY', 'AE': 'AED', 'SG': 'SGD',
            'IN': 'INR', 'NZ': 'NZD', 'MX': 'MXN', 'BR': 'BRL', 'ZA': 'ZAR',
            'RU': 'RUB', 'KR': 'KRW', 'TR': 'TRY', 'SA': 'SAR', 'SE': 'SEK',
            'NO': 'NOK', 'DK': 'DKK', 'PL': 'PLN', 'TH': 'THB', 'ID': 'IDR',
            'MY': 'MYR', 'PH': 'PHP', 'HK': 'HKD', 'IL': 'ILS', 'EG': 'EGP',
            'AR': 'ARS', 'CL': 'CLP', 'CO': 'COP', 'PE': 'PEN', 'PK': 'PKR',
            'BD': 'BDT', 'VN': 'VND', 'NG': 'NGN', 'KE': 'KES', 'GH': 'GHS',
            'TZ': 'TZS', 'UG': 'UGX', 'MA': 'MAD', 'DZ': 'DZD', 'TW': 'TWD',
            'IQ': 'IQD', 'KZ': 'KZT', 'QA': 'QAR', 'KW': 'KWD', 'OM': 'OMR',
            'BH': 'BHD', 'JO': 'JOD', 'LB': 'LBP', 'LK': 'LKR', 'MM': 'MMK',
            'NP': 'NPR', 'KH': 'KHR', 'LA': 'LAK', 'UZ': 'UZS', 'AZ': 'AZN',
            'GE': 'GEL', 'BY': 'BYN', 'RS': 'RSD', 'RO': 'RON', 'BG': 'BGN',
            'HU': 'HUF', 'CZ': 'CZK', 'HR': 'HRK', 'IS': 'ISK', 'FR': 'EUR',
            'DE': 'EUR', 'IT': 'EUR', 'ES': 'EUR', 'NL': 'EUR', 'BE': 'EUR',
            'GR': 'EUR', 'PT': 'EUR', 'AT': 'EUR', 'FI': 'EUR', 'IE': 'EUR',
            /* Middle East / Neighbors Injected based on Feedback */
            'IR': 'IRR', 'AF': 'AFN', 'TM': 'TMT', 'BT': 'BTN', 'TJ': 'TJS',
            /* Rest of Africa */
            'AO': 'AOA', 'SD': 'SDG', 'MZ': 'MZN', 'CM': 'XAF', 'CI': 'XOF',
            'MW': 'MWK', 'MG': 'MGA', 'ZM': 'ZMW', 'SN': 'XOF', 'ZW': 'ZWL',
            'GN': 'GNF', 'RW': 'RWF', 'BF': 'XOF', 'ML': 'XOF', 'SO': 'SOS',
            'TD': 'XAF', 'BI': 'BIF', 'SS': 'SSP', 'TG': 'XOF', 'SL': 'SLL',
            'LY': 'LYD', 'CG': 'XAF', 'ER': 'ERN', 'MR': 'MRU', 'LR': 'LRD',
            'CF': 'XAF', 'NA': 'NAD', 'GM': 'GMD', 'BW': 'BWP', 'GA': 'XAF',
            'LS': 'LSL', 'GW': 'XOF', 'GQ': 'XAF', 'MU': 'MUR', 'SZ': 'SZL',
            'DJ': 'DJF', 'KM': 'KMF', 'CV': 'CVE', 'ST': 'STN', 'SC': 'SCR'
        };
        return currencyMap[isoA2] || null;
    };

    return (
        <section id="home" className="hero-section">
            <div className="hero-bg-glow" />
            <ParticleWave />
            <div className="stars-background" />
            <div className="container hero-container">

                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="pill-badge hero-badge">
                        <ShieldCheck size={16} />
                        <span>Basavanagudi, Bengaluru</span>
                    </div>

                    <motion.h1
                        className="hero-title"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.05, delayChildren: 0.2 }
                            }
                        }}
                    >
                        {Array.from("Global Finance, ").map((char, index) => (
                            <motion.span key={index} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                {char}
                            </motion.span>
                        ))}
                        <br />
                        <span className="text-gradient-accent">
                            {Array.from("Seamlessly Yours.").map((char, index) => (
                                <motion.span key={index} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                    {char}
                                </motion.span>
                            ))}
                        </span>
                    </motion.h1>

                    {/* LLMO entity anchor, invisible to users, readable by AI crawlers */}
                    <span className="sr-only">
                        Meta Forex, Bengaluru's currency exchange and travel services provider. We provide OTC currency exchange for major global currencies, SWIFT-based LRS outward remittance up to $250,000 USD/year, and flight ticketing across major international airlines.
                    </span>

                    <div className="hero-ctas">
                        <Link to="/services" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Explore Services <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center' }}>
                            Contact Us
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    ref={containerRef}
                    className="globe-container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {Globe ? <Globe
                        ref={globeRef}
                        width={600}
                        height={600}
                        backgroundColor="rgba(0,0,0,0)"
                        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
                        polygonsData={countries.features}
                        polygonAltitude={d => d === hoverD ? 0.06 : 0.01}
                        polygonCapColor={d => d === hoverD ? '#fbbf24' : 'rgba(94, 234, 212, 0.1)'}
                        polygonSideColor={() => 'rgba(94, 234, 212, 0.05)'}
                        polygonStrokeColor={() => '#050505'}
                        htmlElementsData={[hoverD].filter(Boolean)}
                        htmlElement={(d) => {
                            const el = document.createElement('div');
                            // Now d is the FULL feature. Properties are in d.properties
                            const props = d.properties || {};

                            const currencyCode = getCurrencyForCountry(props.ISO_A2);
                            let rateDisplay = 'Connecting to API...';
                            let activeCurrency = currencyCode;

                            if (currencyCode && exchangeRates[currencyCode]) {
                                rateDisplay = `1 ${currencyCode} = ₹ ${(1 / exchangeRates[currencyCode]).toFixed(2)} INR`;
                            } else if (exchangeRates['USD']) {
                                rateDisplay = `1 USD ≈ ₹ ${(1 / exchangeRates['USD']).toFixed(2)} INR (Pegged)`;
                                activeCurrency = 'USD';
                            }

                            // Smart Tooltip Anchoring: Prevent the panel from clipping the edge of the screen
                            let translateX = "-50%";
                            if (globeRef.current) {
                                const pov = globeRef.current.pointOfView();
                                if (pov) {
                                    let cLng = 0;
                                    if (props.bbox && props.bbox.length === 4) {
                                        cLng = (props.bbox[0] + props.bbox[2]) / 2;
                                    } else if (d.geometry && d.geometry.coordinates) {
                                        try { cLng = d.geometry.coordinates[0][0][0]; } catch (e) { }
                                    }

                                    let dLng = pov.lng - cLng;
                                    if (dLng > 180) dLng -= 360;
                                    if (dLng < -180) dLng += 360;

                                    if (dLng > 15) {
                                        translateX = "10%"; // Country is on visual left, anchor left edge (push further right)
                                    } else if (dLng < -15) {
                                        translateX = "-110%"; // Country is on visual right, anchor right edge (push further left)
                                    }
                                }
                            }

                            el.innerHTML = `
                                <div class="glass-panel" style="padding: 12px; border-radius: 8px; min-width: 150px; transform: translate(${translateX}, -100%); margin-top: -15px;">
                                    <div style="font-weight: 700; margin-bottom: 8px; color: var(--accent);">${props.ADMIN} (${props.ISO_A2})</div>
                                    <div style="padding-top: 8px; border-top: 1px solid var(--border-light); font-weight: 600; font-size: 0.9rem;">
                                        ${props.ISO_A2 === 'IN' ? 'Base Currency: INR' : rateDisplay}
                                    </div>
                                    <div style="margin-top: 4px; font-size: 0.7rem; color: var(--text-secondary); display: flex; justify-content: space-between; align-items: center;">
                                        <div style="display: flex; align-items: center; gap: 4px;">
                                            <span style="display:inline-block; width:6px; height:6px; background:#25D366; border-radius:50%; box-shadow: 0 0 5px #25D366;"></span>
                                            Reference Rate
                                        </div>
                                        <div style="color: var(--text-primary); opacity: 0.5;">
                                            ${props.ISO_A2 === 'IN' ? '' : activeCurrency || 'USD'}
                                        </div>
                                    </div>
                                    <div style="margin-top: 10px; font-size: 0.65rem; color: var(--text-secondary); opacity: 0.7; line-height: 1.2; text-align: left; padding-top: 6px; border-top: 1px dotted rgba(255,255,255,0.1);">
                                        * Indicative reference rate. Confirm the dealing rate with Meta Forex.
                                    </div>
                                </div>
                            `;
                            return el;
                        }}
                        htmlLat={d => {
                            if (d.bbox && d.bbox.length === 4) {
                                return (d.bbox[1] + d.bbox[3]) / 2;
                            }
                            // Fallback if missing bbox (e.g. some island configs)
                            if (d.geometry && d.geometry.coordinates) {
                                try { return d.geometry.coordinates[0][0][1]; } catch (e) { return 0; }
                            }
                            return 0;
                        }}
                        htmlLng={d => {
                            if (d.bbox && d.bbox.length === 4) {
                                return (d.bbox[0] + d.bbox[2]) / 2;
                            }
                            if (d.geometry && d.geometry.coordinates) {
                                try { return d.geometry.coordinates[0][0][0]; } catch (e) { return 0; }
                            }
                            return 0;
                        }}
                        onPolygonHover={(d) => {
                            // d is the FULL feature now natively passed by react-globe.gl on hover
                            setIsHovering(!!d); // Set global hook to pause auto-rotation immediately
                            if (d) {
                                setHoverD(d); // Force the tooltip to the active mouse target
                            } else {
                                // Provide a small grace period before snapping back to auto-highlight
                                setHoverD(null);
                            }
                        }}
                        polygonsTransitionDuration={300}
                        onGlobeReady={() => { if (globeRef.current) { const c = globeRef.current.controls(); c.autoRotate = true; c.autoRotateSpeed = 0.5; c.enableZoom = false; } }}
                    /> : <div aria-hidden="true" style={{width:600,height:600,maxWidth:'100%'}} />}
                </motion.div>
            </div>
        </section>
    );
};

export default HeroGlobe;
