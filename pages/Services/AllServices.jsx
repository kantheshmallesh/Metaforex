import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RefreshCcw, CreditCard, Key, Plane, ShieldCheck, Map, Globe, FileText, ArrowRight } from 'lucide-react';
import ParticleWave from '../../components/ParticleWave';
import SEO from '../../components/SEO';
import './AllServices.css';

const HUB_DATA = [
    {
        category: "Forex Hub",
        accent: "rgba(16, 185, 129, 0.4)", // Teal
        services: [
            { title: "Live Currency Exchange", icon: <RefreshCcw size={28} />, desc: "RBI-Authorized FFMC providing instant OTC conversion for 50+ fiat currencies (USD, EUR, GBP, AED, SGD) at live interbank-linked rates with zero hidden commission.", path: "/forex/exchange" },
            { title: "Multi-Currency Forex Cards", icon: <CreditCard size={28} />, desc: "Load up to 15 foreign currencies on a single reloadable card with 0% cross-currency markup — saving 3.5–5% vs standard bank credit cards on every international transaction.", path: "/forex/cards" },
            { title: "Outward LRS Remittance", icon: <Key size={28} />, desc: "SWIFT-based outward transfers under the RBI Liberalised Remittance Scheme (LRS) up to $250,000 USD per financial year for university fees, family maintenance, and investments.", path: "/forex/remittance" }
        ]
    },
    {
        category: "Travel Hub",
        accent: "rgba(37, 99, 235, 0.4)", // Blue
        services: [
            { title: "Air Ticketing", icon: <Plane size={28} />, desc: "IATA-compliant direct flight allocations from 250+ global airlines with corporate business-class rates, group booking discounts, and 24/7 post-landing support.", path: "/travel/air-ticketing" },
            { title: "Global Tours", icon: <Map size={28} />, desc: "Fully curated private and group tour packages to Europe, Dubai, Southeast Asia, and Maldives — booked directly at wholesale B2B prices via our IATA-approved agency status.", path: "https://payanatrails.com/" },
            { title: "Travel Insurance", icon: <ShieldCheck size={28} />, desc: "Zero-deductible policies providing up to $500,000 medical hospitalization coverage via a cashless network of 10,000+ global hospitals. Covers trip cancellations and lost baggage.", path: "/travel/insurance" }
        ]
    },
    {
        category: "Documentation Hub",
        accent: "rgba(139, 92, 246, 0.4)", // Purple
        services: [
            { title: "Visa Assistance", icon: <Globe size={28} />, desc: "Expert visa consultation for 25+ destinations (USA, UK, Schengen, UAE, Singapore) with DS-160 support, mock consular interviews, and a 98% approval success rate.", path: "/travel/visa" },
            { title: "Passport Consultancy", icon: <FileText size={28} />, desc: "Official Passport Seva consultancy covering Fresh Issuance, Tatkaal Expeditions (1–3 days), Lost Passport Reissues with FIR filing, and Police Clearance Certificates (PCC).", path: "/travel/passport" },
            { title: "Certificate Attestation", icon: <FileText size={28} />, desc: "Full MEA Apostille (State HRD → New Delhi MEA stamp) and Embassy Attestation for UAE/Qatar for Educational Degrees, Birth Certificates, and Commercial Registries.", path: "/travel/attestation" }
        ]
    }
];

// Stagger Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};
const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 400, damping: 30 } }
};

const AllServices = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const servicesSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": HUB_DATA.flatMap((hub, index) =>
            hub.services.map((svc, i) => ({
                "@type": "ListItem",
                "position": (index * 3) + i + 1,
                "item": {
                    "@type": "Service",
                    "name": svc.title,
                    "description": svc.desc,
                    "provider": {
                        "@type": "FinancialService",
                        "name": "Meta Forex"
                    }
                }
            }))
        )
    };

    return (
        <div className="all-services-page">
            <SEO
                title="All Services | Meta Forex - Money Exchange & Travel Solutions"
                description="Explore Meta Forex's full suite of integrated financial and travel services: live currency exchange, forex cards, outward remittance, air ticketing, and visa assistance."
                keywords="forex services Bangalore, buy forex cards online, foreign currency exchange, TT remittance from India, international flight ticketing, Schengen visa assistance, Thomas Cook Bangalore alternatives, BookMyForex exchange rates, KSTDC tour packages, passport agent near me"
                url="https://metaforex.in/services"
                schemaMarkup={servicesSchema}
            />
            <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
                <div className="services-hub-blob" style={{ position: 'absolute' }} />
                <ParticleWave />
                <div className="stars-background" style={{ position: 'absolute' }} />
            </div>

            <div className="container all-services-content">
                {/* Hub Header */}
                <motion.div
                    className="hub-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hub-title">The Complete <span className="text-gradient">Ecosystem.</span></h1>
                    <p className="hub-subtitle">
                        Meta Forex is an <strong>RBI-Authorized Full Fledged Money Changer (FFMC)</strong> and <strong>IATA-approved travel agency</strong> in Bengaluru. Our integrated ecosystem covers live forex exchange (50+ currencies), LRS remittance (up to $250,000/year), zero-markup multi-currency cards, visa processing for 25+ countries, Tatkaal passport services, and MEA Apostille — all under one roof.
                    </p>
                </motion.div>

                {/* Staggered Grid Map */}
                <div className="hub-clusters">
                    {HUB_DATA.map((hub, hubIndex) => (
                        <motion.div
                            key={hubIndex}
                            className="hub-category-block"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: hubIndex * 0.15 }}
                        >
                            <h2 className="category-marker" style={{ textShadow: `0 0 15px ${hub.accent}` }}>
                                {hub.category}
                            </h2>

                            <motion.div
                                className="glass-grid"
                                variants={containerVariants}
                                initial="hidden"
                                animate="show"
                            >
                                {hub.services.map((svc, i) => (
                                    <motion.div key={i} variants={itemVariants}>
                                        {svc.path.startsWith('http') ? (
                                            <a href={svc.path} target="_blank" rel="noopener noreferrer" className="glass-card">
                                                <div className="glass-card-border" style={{ background: `linear-gradient(135deg, ${hub.accent}, transparent)` }} />
                                                <div className="glass-card-inner">
                                                    <div className="card-top">
                                                        <div className="card-icon" style={{ color: hub.accent.replace('0.4', '1') }}>
                                                            {svc.icon}
                                                        </div>
                                                        <ArrowRight className="card-arrow" size={20} />
                                                    </div>
                                                    <h3>{svc.title}</h3>
                                                    <p>{svc.desc}</p>
                                                </div>
                                            </a>
                                        ) : (
                                            <Link to={svc.path} className="glass-card">
                                                <div className="glass-card-border" style={{ background: `linear-gradient(135deg, ${hub.accent}, transparent)` }} />
                                                <div className="glass-card-inner">
                                                    <div className="card-top">
                                                        <div className="card-icon" style={{ color: hub.accent.replace('0.4', '1') }}>
                                                            {svc.icon}
                                                        </div>
                                                        <ArrowRight className="card-arrow" size={20} />
                                                    </div>
                                                    <h3>{svc.title}</h3>
                                                    <p>{svc.desc}</p>
                                                </div>
                                            </Link>
                                        )}
                                    </motion.div>
                                ))}
                            </motion.div>

                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AllServices;
