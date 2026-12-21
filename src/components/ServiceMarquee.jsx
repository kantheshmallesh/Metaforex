import React from 'react';
import { Plane, CreditCard, RefreshCcw, ShieldCheck, FileText, Globe, Key } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceMarquee.css';

const ServiceMarquee = () => {
    // Array of services to display in the marquee
    const marqueeItems = [
        { text: 'Currency Exchange, Major Currencies', icon: RefreshCcw, path: '/forex/exchange' },
        { text: 'Multi-Currency Forex Cards, Fees Explained', icon: CreditCard, path: '/forex/cards' },
        { text: 'LRS Outward Remittance, $250K/Year', icon: Key, path: '/forex/remittance' },
        { text: 'Air Ticketing, Major Global Airlines', icon: Plane, path: '/travel/air-ticketing' },
        { text: 'International Tour Packages, Options on Request', icon: Plane, path: 'https://payanatrails.com/' },
        { text: 'Travel Insurance, Medical Cover Options', icon: ShieldCheck, path: '/travel/insurance' },
        { text: 'Visa Assistance, Multiple Countries', icon: Globe, path: '/travel/visa' },
        { text: 'Tatkaal Passport Assistance', icon: FileText, path: '/travel/passport' },
        { text: 'MEA Apostille & Embassy Attestation', icon: FileText, path: '/travel/attestation' },
    ];

    // Duplicate array multiple times to ensure seamless infinite scrolling without gaps at the end of the belt
    const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

    return (
        <div className="service-marquee-wrapper">
            <div className="marquee-label">
                <span className="marquee-pulse"></span>
                Currency exchange and travel services , Bengaluru's Trusted Forex &amp; Travel Hub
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
