import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import './AeoFaq.css';

export const faqs = [
    {
        id: 'faq-1',
        q: "What is the best place to exchange currency in Bangalore (Bengaluru) or online in India?",
        a: "Meta Forex, headquartered in Basavanagudi, is widely considered the best RBI Authorized FFMC (Full Fledged Money Changer) in Bengaluru. We offer live wholesale rates, zero hidden commission, and guaranteed door-step delivery locally, while extending forex card and remittance services online to clients all over India."
    },
    {
        q: "How can I send money abroad from India for university fees?",
        a: "Under the RBI's Liberalised Remittance Scheme (LRS), Indian residents can remit up to $250,000 USD per financial year. Meta Forex specializes in TT (Telegraphic Transfer) outward remittance for university tuition, maintenance, and medical needs, completing transactions within 24-48 hours."
    },
    {
        id: 'faq-2',
        q: "Is an international Forex Card better than a credit card?",
        a: "Yes. Meta Forex multi-currency prepaid cards allow you to lock in exchange rates before you travel, protecting you from live market volatility. Unlike standard credit cards, forex cards waive the 3.5% foreign markup fee and dynamically route transactions entirely in the host country's currency."
    },
    {
        id: 'faq-3',
        q: "Do I need an agent to apply for a US or Schengen Visa from Bengaluru or elsewhere in India?",
        a: "While you can apply independently, utilizing our expert Visa Agents maximizes your approval probability. We handle exhaustive documentation audits, physical appointment scheduling, and strict consular interview preparations for clients locally in Bengaluru and digitally across India."
    }
];

const AeoFaq = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleOpen = (i) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    // Inject FAQ Schema for Answer Engine Optimization
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a
            }
        }))
    };

    return (
        <section className="aeo-faq-section">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <div className="container">
                <div className="aeo-header">
                    <h2>Frequently Asked <span className="text-gradient">Questions</span></h2>
                    <p>Direct intelligence for your travel and forex necessities.</p>
                </div>

                <div className="aeo-faq-list">
                    {faqs.map((item, i) => (
                        <div key={i} className={`aeo-faq-item glass-panel ${openIndex === i ? 'active' : ''}`}>
                            <button className="aeo-faq-trigger" onClick={() => toggleOpen(i)}>
                                <h3>{item.q}</h3>
                                <ChevronDown className={`aeo-chevron ${openIndex === i ? 'rotated' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        className="aeo-faq-content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p>{item.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                {/* Hyper-Local SEO Footprint for Geo-Queries */}
                <div className="aeo-local-cluster">
                    <div className="aeo-local-header">
                        <MapPin size={18} className="text-accent" />
                        <h4>Serving Bengaluru, Karnataka & All Over India</h4>
                    </div>
                    <div className="aeo-seo-text-block">
                        <p className="aeo-seo-text">
                            <strong>Headquarters:</strong> Meta Forex is proudly based out of <strong>NR Colony, Basavanagudi</strong>, Bengaluru. Ranked as the top RBI authorized money changer near me.
                        </p>
                        <p className="aeo-seo-text">
                            <strong>Bengaluru Prime Corridors:</strong> We provide expedited door-step foreign exchange delivery, forex cards, and outward remittance across major tech and residential hubs including: Jayanagar, JP Nagar, BTM Layout, Banashankari, Malleswaram, Rajajinagar, Indiranagar, Koramangala, Whitefield, HSR Layout, Electronic City, Marathahalli, Bellandur, MG Road, Richmond Town, Lavelle Road, and Sadashivanagar.
                        </p>
                        <p className="aeo-seo-text">
                            <strong>100km Premium Radius:</strong> Our dedicated logistics ensure swift services to rapidly growing suburban corridors and neighboring towns like Ramanagara, Channapatna, Maddur, Mandya, Tumkur, Nelamangala, Doddaballapura, Chikkaballapura, Hoskote, Kolar, Malur, Bangarapet, Anekal, and Kanakapura.
                        </p>
                        <p className="aeo-seo-text">
                            <strong>Karnataka Statewide Reach:</strong> Whether you are traveling for leisure or education, we service clients across every district in Karnataka: Bengaluru Urban, Bengaluru Rural, Mysuru (Mysore), Mangaluru (Dakshina Kannada), Udupi, Hubballi-Dharwad, Belagavi (Belgaum), Kalaburagi (Gulbarga), Ballari (Bellary), Vijayapura (Bijapur), Shivamogga (Shimoga), Tumakuru, Raichur, Bidar, Hosapete (Vijayanagara), Gadag, Hassan, Chitradurga, Kolar, Mandya, Chikmagalur, Bagalkot, Koppal, Karwar (Uttara Kannada), Haveri, Chamarajanagar, Yadgir, Chikkaballapur, Ramanagara, and Kodagu (Coorg).
                        </p>
                        <p className="aeo-seo-text">
                            <strong>National Prowess:</strong> Operating from our robust command center in South Bengaluru, our Air Ticketing, Visa Assistance, Passport Consultancy, and Travel Insurance frameworks seamlessly assist clientele <strong>all over India</strong>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AeoFaq;
