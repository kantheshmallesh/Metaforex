import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RefreshCcw, CreditCard, Plane, Map, FileCheck, BookOpen, Key, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Services.css';

const services = [
    {
        title: 'Global Currency Exchange',
        description: 'RBI-Authorized OTC conversion for 50+ fiat currencies (USD, EUR, GBP, AED, SGD) at live interbank-linked rates. Zero hidden commission. Physical stock of $100,000 equivalent maintained daily.',
        icon: RefreshCcw,
        path: '/forex/exchange'
    },
    {
        title: 'Multi-Currency Forex Cards',
        description: 'Load up to 15 currencies on a single reloadable card. 0% cross-currency markup — saving 3.5–5% vs standard bank credit cards. Accepted globally including USA, UK, Europe, and UAE.',
        icon: CreditCard,
        path: '/forex/cards'
    },
    {
        title: 'Air Ticketing & Tours',
        description: 'IATA-compliant flight bookings from 250+ global airlines at corporate B2B rates. Bespoke international tour packages to Europe, Dubai, Maldives, and Southeast Asia.',
        icon: Plane,
        path: '/travel/air-ticketing'
    },
    {
        title: 'Comprehensive Travel Insurance',
        description: 'Zero-deductible international travel insurance with up to $500,000 emergency medical cover. Cashless direct billing at 10,000+ hospitals globally. Covers trip cancellations and lost baggage.',
        icon: ShieldCheck,
        path: '/travel/insurance'
    }
];

const Services = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["0.2 1", "1 1"]
    });

    const handleMouseMove = (e) => {
        const cards = document.querySelectorAll('.service-card');
        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    };

    return (
        <section id="services" className="services-section" ref={containerRef} onMouseMove={handleMouseMove}>
            <div className="container">

                <motion.div
                    className="services-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="services-subtitle">What We Do</span>
                    <h2 className="services-title">More than just <span className="text-gradient">exchange.</span></h2>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={index}
                                className="service-card"
                                initial={{ opacity: 0, y: 80, rotateX: 45, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.15,
                                    ease: [0.21, 0.47, 0.32, 0.98]
                                }}
                            >
                                <div className="card-content">
                                    <div className="service-icon-wrapper">
                                        <Icon className="service-icon" size={28} />
                                    </div>
                                    <h3 className="service-card-title">{service.title}</h3>
                                    <p className="service-card-desc">{service.description}</p>
                                    <Link to={service.path} className="service-link">
                                        Learn more <ArrowRight size={16} className="arrow-icon" />
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Services;
