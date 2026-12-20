import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import logoText from '../assets/logo-text.png';
import logoIcon from '../assets/logo-icon.png';
import './Navigation.css'; // Reusing logo classes

const Footer = () => {
    return (
        <footer style={{ borderTop: '1px solid var(--border-light)', padding: '2rem 0', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>

                    <Link to="/" className="logo-container" style={{ display: 'flex', alignItems: 'center' }}>
                        <img src={logoIcon} alt="Meta Forex Icon" style={{ height: '60px', objectFit: 'contain' }} loading="lazy" />
                        <img src={logoText} alt="Meta Forex" style={{ height: '36px', objectFit: 'contain', marginLeft: '16px' }} loading="lazy" />
                    </Link>



                    <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        <Link to="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</Link>
                        <Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link>
                        <Link to="/rbi-guidelines" style={{ color: 'inherit', textDecoration: 'none' }}>RBI Guidelines</Link>
                    </div>

                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', lineHeight: '1.8' }}>
                    <strong style={{ color: 'rgba(255,255,255,0.6)' }}>Meta Forex Private Limited</strong> &mdash; RBI-Authorized Full Fledged Money Changer (FFMC) | FEMA Compliant<br />
                    #15/1, 2nd Main Road, 7th Cross, N.R Colony, Basavanagudi, Bengaluru &mdash; 560004, Karnataka, India<br />
                    <a href="tel:+919845357630" style={{ color: 'inherit', textDecoration: 'none' }}>+91 98453 57630</a> &nbsp;|&nbsp;
                    <a href="mailto:Exchange@metaforex.in" style={{ color: 'inherit', textDecoration: 'none' }}>Exchange@metaforex.in</a> &nbsp;|&nbsp;
                    Mon&ndash;Sat: 9:30 AM &ndash; 7:30 PM IST &nbsp;|&nbsp; Sun: 10:30 AM &ndash; 2:00 PM IST
                </div>

                <div style={{ marginTop: '1rem', textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: '0.875rem' }}>
                    &copy; Meta Forex. All rights reserved. An RBI-Authorized Full Fledged Money Changer (FFMC).
                </div>
            </div>
        </footer>
    );
};

export default Footer;
