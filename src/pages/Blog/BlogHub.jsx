import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, BookOpen, Tag } from 'lucide-react';
import SEO from '../../components/SEO';
import ParticleWave from '../../components/ParticleWave';
import { BLOG_POSTS } from './BlogData.jsx';
import './BlogHub.css';

const BlogHub = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'Forex', 'Remittance', 'Travel', 'Visa', 'Passport', 'Immigration'];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredPosts = filter === 'All' 
        ? BLOG_POSTS 
        : BLOG_POSTS.filter(post => post.category === filter);

    const schemaMarkup = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Meta Forex Insights",
        "description": "Expert intelligence on foreign exchange strategies, visa applications, global travel tips, and overseas university remittances from India.",
        "url": "https://metaforex.in/insights",
        "publisher": {
            "@type": "Organization",
            "name": "Meta Forex"
        }
    };

    return (
        <div className="blog-hub-page">
            <SEO
                title="Insights & Intelligence | Meta Forex Blog"
                description="Stay ahead with exclusive intelligence on RBI LRS remittance limits, multi-currency forex cards, Schengen visa interview tips, and cheap international flights."
                keywords="forex blog India, outward remittance guide, LRS limit 2024, US visa interview tips, forex card vs credit card, travel intelligence Bangalore"
                url="https://metaforex.in/insights"
                schemaMarkup={schemaMarkup}
            />

            <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
                <div className="blog-bg-glow" style={{ position: 'absolute' }} />
                <ParticleWave />
                <div className="stars-background" style={{ position: 'absolute' }} />
            </div>

            <main className="container blog-content">
                <motion.div 
                    className="blog-hero"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="blog-badge"><BookOpen size={16}/> Intelligence Engine</div>
                    <h1 className="blog-title">Global <span className="text-gradient">Insights.</span></h1>
                    <p className="blog-subtitle">
                        Actionable intelligence on navigating cross-border finance, securing complex consular visas, and optimizing your international travel logistics.
                    </p>
                </motion.div>

                <div className="blog-filter-bar">
                    {categories.map(cat => (
                        <button 
                            key={cat}
                            className={`blog-filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <motion.div layout className="blog-masonry-grid">
                    <AnimatePresence>
                        {filteredPosts.map((post) => (
                            <motion.article 
                                key={post.id}
                                className="blog-card glass-panel"
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="blog-card-visual" style={{ background: `linear-gradient(135deg, ${post.color}, transparent)` }}>
                                    {post.icon}
                                </div>
                                <div className="blog-card-body">
                                    <div className="blog-meta">
                                        <span className="blog-cat"><Tag size={12}/> {post.category}</span>
                                    </div>
                                    <h2 className="blog-card-title">{post.title}</h2>
                                    <p className="blog-card-excerpt">{post.excerpt}</p>
                                    
                                    <div className="blog-card-footer">
                                        <span className="blog-read-time"><Clock size={12}/> {post.readTime}</span>
                                        <Link to={`/insights/${post.slug}`} className="blog-read-btn">
                                            Read File <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </main>
        </div>
    );
};

export default BlogHub;
