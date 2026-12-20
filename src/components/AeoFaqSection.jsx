import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/* AEO FAQ Accordion — Visible to both users & AI crawlers
   Each <details> is also readable by Google Featured Snippet extraction */

const AeoFaqSection = ({ title = "Frequently Asked Questions", faqs }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

    return (
        <section style={{
            padding: '4rem 0',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            marginTop: '2rem'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                    fontWeight: 700,
                    marginBottom: '2rem',
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #5eead4 0%, #14b8a6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    {title}
                </h2>

                <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            style={{
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                transition: 'border-color 0.2s'
                            }}
                        >
                            <button
                                onClick={() => toggle(i)}
                                aria-expanded={openIndex === i}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1.1rem 1.4rem',
                                    background: 'none',
                                    border: 'none',
                                    color: '#fff',
                                    fontFamily: 'inherit',
                                    fontSize: '0.95rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    gap: '1rem'
                                }}
                            >
                                <span>{faq.question}</span>
                                <ChevronDown
                                    size={18}
                                    style={{
                                        flexShrink: 0,
                                        color: 'var(--accent)',
                                        transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.25s ease'
                                    }}
                                />
                            </button>

                            {openIndex === i && (
                                <div style={{
                                    padding: '0 1.4rem 1.2rem',
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.75',
                                    borderTop: '1px solid rgba(255,255,255,0.05)'
                                }}>
                                    <p style={{ margin: '0.8rem 0 0' }}>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AeoFaqSection;
