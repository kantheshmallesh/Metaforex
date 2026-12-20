import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle, Quote } from 'lucide-react';
import './GoogleReviews.css';

const REVIEWS = [
    {
        name: "Abhishek Rao",
        date: "2 weeks ago",
        review: "Excellent service! Got the best exchange rate for USD compared to banks and airport counters. The staff is extremely professional.",
        rating: 5
    },
    {
        name: "Sneha Reddy",
        date: "1 month ago",
        review: "I applied for a Schengen visa through Meta Forex. They handled the entire documentation flawlessly, and I got my visa approved in 5 days.",
        rating: 5
    },
    {
        name: "Vikram Mehta",
        date: "3 months ago",
        review: "Their Forex Card is a lifesaver. Zero markup, easy to reload online, and works perfectly in Europe. Highly recommend for frequent travelers.",
        rating: 5
    }
];

const GoogleReviews = () => {
    return (
        <section className="google-reviews-section">
            <div className="container">
                <motion.div 
                    className="gr-header"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="gr-badge">
                        <MessageCircle size={16} /> Verified Client Feedback
                    </div>
                    <h2>Trusted by <span className="text-gradient">Thousands.</span></h2>
                    <p>Don't just take our word for it. Read what our clients have to say on Google Reviews.</p>
                </motion.div>

                <div className="gr-grid">
                    {REVIEWS.map((r, idx) => (
                        <motion.div 
                            key={idx}
                            className="gr-card glass-panel"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                        >
                            <Quote size={32} className="gr-quote-icon" />
                            <div className="gr-stars">
                                {[...Array(r.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                                ))}
                            </div>
                            <p className="gr-text">"{r.review}"</p>
                            <div className="gr-author">
                                <div className="gr-avatar">
                                    {r.name.charAt(0)}
                                </div>
                                <div>
                                    <h4>{r.name}</h4>
                                    <span>{r.date}</span>
                                </div>
                                <div className="gr-google-icon">
                                    <svg viewBox="0 0 24 24" width="24" height="24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div 
                    className="gr-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <a href="https://g.page/metaforex/review?rc" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        View All Reviews on Google
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default GoogleReviews;
