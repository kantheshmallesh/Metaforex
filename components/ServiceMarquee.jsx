import React from 'react';
import { Plane, CreditCard, RefreshCcw, ShieldCheck, FileText, Globe, Key } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceMarquee.css';

const ServiceMarquee = () => {
    // Array of services to display in the marquee
    const marqueeItems = [
        { text: 'Live Currency Exchange — 50+ Currencies', icon: RefreshCcw, path: '/forex/exchange' },
        { text: 'Multi-Currency Forex Cards — 0% Markup', icon: CreditCard, path: '/forex/cards' },
        { text: 'LRS Outward Remittance — $250K/Year', icon: Key, path: '/forex/remittance' },
        { text: 'Air Ticketing — 250+ Global Airlines', icon: Plane, path: '/travel/air-ticketing' },
        { text: 'International Tour Packages — IATA Approved', icon: Plane, path: 'https://payanatrails.com/' },
        { text: 'Travel Insurance — $500K Medical Cover', icon: ShieldCheck, path: '/travel/insurance' },
        { text: 'Visa Assistance — 25+ Countries', icon: Globe, path: '/travel/visa' },
        { text: 'Tatkaal Passport — 1 to 3 Days Express', icon: FileText, path: '/travel/passport' },
        { text: 'MEA Apostille & Embassy Attestation', icon: FileText, path: '/travel/attestation' },
    ];

    // Duplicate array multiple times to ensure seamless infinite scrolling without gaps at the end of the belt
    const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

    return (
        <div className="service-marquee-wrapper">
            <div className="marquee-label">
                <span className="marquee-pulse"></span>
                RBI Authorized FFMC &mdash; Bengaluru's Trusted Forex &amp; Travel Hub
            </div>
            <div className="service-marquee-container">
                <div className="service-marquee-track">
                    {duplicatedItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            item.path.startsWith('http') ? (
                                <a key={index} href={item.path} target="_blank" rel="noopener noreferrer" className="marquee-item" style={{ textDecoration: 'none' }}>
                                    <Icon size={18} className="marquee-icon" />
                                    <span>{item.text}</span>
                                </a>
                            ) : (
                                <Link key={index} to={item.path} className="marquee-item" style={{ textDecoration: 'none' }}>
                                    <Icon size={18} className="marquee-icon" />
                                    <span>{item.text}</span>
                                </Link>
                            )
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ServiceMarquee;
