import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Instagram, Linkedin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [message, setMessage] = useState('');

    const [buttonState, setButtonState] = useState('default');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setButtonState('sending');

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: `New Website Inquiry from ${fullName}`,
                    from_name: fullName,
                    email: email,
                    phone: phoneNumber,
                    message: message
                })
            });

            const result = await response.json();
            if (result.success) {
                setButtonState('sent');
                // Clear form
                setFullName('');
                setEmail('');
                setPhoneNumber('');
                setMessage('');
            } else {
                console.error("Web3Forms Error:", result);
                setButtonState('default');
                alert("Failed to send message. Please try again.");
            }
        } catch (error) {
            console.error("Network Error:", error);
            setButtonState('default');
            alert("Network error. Please try again.");
        }

        // Reset button after 4 seconds
        setTimeout(() => setButtonState('default'), 4000);
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">

                <motion.div
                    className="contact-info"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                >
                    <div>
                        <span className="services-subtitle">Get in Touch</span>
                        <h2 className="contact-title">Let's Talk Global.</h2>
                        <p className="contact-desc">
                            Have questions about live LRS exchange rates, corporate telegraphic transfers, or Schengen visa processing?
                            Reach out to Meta Forex, Bangalore's premier RBI-Authorized currency exchange provider.
                        </p>
                    </div>

                    <div className="contact-methods">
                        <div className="contact-method-item" style={{ alignItems: 'flex-start' }}>
                            <div className="method-icon"><MapPin size={24} /></div>
                            <div className="method-text">
                                <span className="method-label">Headquarters</span>
                                <a href="https://maps.app.goo.gl/GRDiC7ambtFyxN3P9" target="_blank" rel="noopener noreferrer" className="method-value" style={{ lineHeight: '1.4', textDecoration: 'none', transition: 'color 0.2s', cursor: 'pointer' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}>
                                    #15/1, 2nd main road, 7th cross,<br />N.R Colony, Bengaluru - 560004
                                </a>
                            </div>
                        </div>
                        <div className="contact-method-item">
                            <div className="method-icon"><Phone size={24} /></div>
                            <div className="method-text">
                                <span className="method-label">Phone Support</span>
                                <span className="method-value" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    <a href="tel:08035912707" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s', fontWeight: 'bold' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}>080 359 12707 (HQ Landline)</a>
                                    <a href="tel:+919845357630" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}>+91 98453 57630 (Kanthesh M.D)</a>
                                    <a href="tel:+919845357637" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}>+91 98453 57637 (Bhavana M.D)</a>
                                </span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div className="contact-method-item">
                                <div className="method-icon"><Mail size={24} /></div>
                                <div className="method-text" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <span className="method-label">Email</span>
                                    <a href="mailto:Exchange@metaforex.in" className="method-value" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.2s', alignSelf: 'flex-start' }} onMouseOver={(e) => e.target.style.color = 'var(--accent)'} onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}>
                                        Exchange@metaforex.in
                                    </a>
                                    <div className="social-links" style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                                        <a href="https://www.instagram.com/metaforexindia" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', transition: 'color 0.2s', padding: '0.25rem' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'var(--accent)'} aria-label="Visit Meta Forex Instagram" title="Meta Forex Instagram">
                                            <Instagram size={20} />
                                        </a>
                                        <a href="https://www.linkedin.com/company/meta-forex/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', transition: 'color 0.2s', padding: '0.25rem' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'var(--accent)'} aria-label="Visit Meta Forex LinkedIn" title="Meta Forex LinkedIn">
                                            <Linkedin size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="contact-form-wrapper"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                name="name"
                                type="text"
                                className="form-input"
                                placeholder="John Doe"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                name="email"
                                type="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group full-width">
                            <label className="form-label">Phone Number</label>
                            <input
                                name="phone"
                                type="tel"
                                className="form-input"
                                placeholder="+91 90000 00000"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group full-width">
                            <label className="form-label">How can we help?</label>
                            <textarea
                                name="message"
                                className="form-textarea"
                                placeholder="I am looking for foreign currency exchange rates for..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary submit-btn" disabled={buttonState === 'sending'} style={{ gridColumn: '1 / -1', opacity: buttonState === 'sending' ? 0.7 : 1, cursor: buttonState === 'sending' ? 'wait' : 'pointer', background: buttonState === 'sent' ? '#10b981' : 'var(--text-primary)', color: buttonState === 'sent' ? '#000' : 'var(--bg-primary)' }}>
                            {buttonState === 'default' && <>Send Message <Send size={18} /></>}
                            {buttonState === 'sending' && "Sending..."}
                            {buttonState === 'sent' && "✅ Message Sent Successfully!"}
                        </button>
                    </form>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
