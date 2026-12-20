import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';
import ParticleWave from '../../components/ParticleWave';
import { BLOG_POSTS } from './BlogData.jsx';
import './ArticleTemplate.css';

// Import raw content payload components
import ArticleLRS from './Articles/ArticleLRS';
import ArticleForexCard from './Articles/ArticleForexCard';
import ArticleVisa from './Articles/ArticleVisa';
import ArticleSchengen from './Articles/ArticleSchengen';
import ArticleCorporateForex from './Articles/ArticleCorporateForex';
import ArticleNreNro from './Articles/ArticleNreNro';
import ArticlePassportTatkaal from './Articles/ArticlePassportTatkaal';
import ArticlePassportRenewal from './Articles/ArticlePassportRenewal';
import ArticleTravelInsurance from './Articles/ArticleTravelInsurance';
import ArticleImmigrationStudents from './Articles/ArticleImmigrationStudents';
import ArticleForexExchange from './Articles/ArticleForexExchange';
import ArticleGroupTours from './Articles/ArticleGroupTours';
import ArticleDubaiUAEVisa from './Articles/ArticleDubaiUAEVisa';
import ArticleMEAApostille from './Articles/ArticleMEAApostille';
import ArticleAirportVsFFMC from './Articles/ArticleAirportVsFFMC';
import ArticleTCSOnForex from './Articles/ArticleTCSOnForex';
import ArticleJapanVisa from './Articles/ArticleJapanVisa';
import ArticleBestTimeFlights from './Articles/ArticleBestTimeFlights';
import ArticleEuropeMoneyGuide from './Articles/ArticleEuropeMoneyGuide';

const ArticleTemplate = () => {
    const { slug } = useParams();
    const post = BLOG_POSTS.find(p => p.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return (
            <div className="article-not-found">
                <h2>Article not found</h2>
                <Link to="/insights" className="btn-primary">Return to Insights</Link>
            </div>
        );
    }

    const schemaMarkup = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt,
        "author": {
            "@type": "Organization",
            "name": post.author
        },
        "publisher": {
            "@type": "Organization",
            "name": "Meta Forex",
            "logo": {
                "@type": "ImageObject",
                "url": "https://metaforex.in/images/metaforex-logo.png"
            }
        },
        "datePublished": "2026-03-12T08:00:00+08:00",
        "dateModified": "2026-03-12T08:00:00+08:00",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://metaforex.in/insights/${post.slug}`
        }
    };

    const faqSchemaMarkup = post.faqData ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": post.faqData.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    } : null;

    // We pass an array of schemas instead of just one if FAQs exist.
    const schemas = faqSchemaMarkup ? [schemaMarkup, faqSchemaMarkup] : schemaMarkup;

    // Routing Logic to select the correct body content
    const renderContent = () => {
        switch (slug) {
            case 'lrs-remittance-student-guide-2024': return <ArticleLRS />;
            case 'forex-cards-vs-credit-cards-markup-fees': return <ArticleForexCard />;
            case 'us-b1-b2-visa-consular-interview-hacks': return <ArticleVisa />;
            case 'schengen-visa-fast-track-india': return <ArticleSchengen />;
            case 'corporate-forex-tt-remittance-solutions': return <ArticleCorporateForex />;
            case 'nre-nro-repatriation-guide': return <ArticleNreNro />;
            case 'tatkaal-passport-dispatch-guide': return <ArticlePassportTatkaal />;
            case 'passport-renewal-reissue-difference': return <ArticlePassportRenewal />;
            case 'travel-insurance-claims-deductibles': return <ArticleTravelInsurance />;
            case 'international-student-gic-blocked-account': return <ArticleImmigrationStudents />;
            case 'buy-foreign-currency-online-bangalore': return <ArticleForexExchange />;
            case 'international-group-tours-red-flags': return <ArticleGroupTours />;
            case 'dubai-uae-visa-indians-guide': return <ArticleDubaiUAEVisa />;
            case 'mea-apostille-process-india': return <ArticleMEAApostille />;
            case 'airport-vs-ffmc-currency-exchange': return <ArticleAirportVsFFMC />;
            case 'tcs-on-forex-how-to-claim': return <ArticleTCSOnForex />;
            case 'japan-visa-requirements-india': return <ArticleJapanVisa />;
            case 'best-time-book-international-flights-india': return <ArticleBestTimeFlights />;
            case 'forex-card-cash-europe-trip-tips': return <ArticleEuropeMoneyGuide />;
            default: return <p>Content is being uploaded.</p>;
        }
    };

    return (
        <article className="article-page">
            <SEO
                title={`${post.title} | Meta Forex Insights`}
                description={post.excerpt}
                keywords={post.keywords}
                url={`https://metaforex.in/insights/${post.slug}`}
                schemaMarkup={schemas}
            />

            <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
                <div className="article-bg-glow" style={{ position: 'absolute', background: `radial-gradient(circle, ${post.color} 0%, transparent 70%)` }} />
                <ParticleWave />
                <div className="stars-background" style={{ position: 'absolute' }} />
            </div>

            <div className="container article-container">
                <motion.div 
                    className="article-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Link to="/insights" className="article-back-link">
                        <ArrowLeft size={16} /> Back to Insights
                    </Link>

                    <div className="article-meta-tags">
                        <span className="metadata-pill"><Tag size={14}/> {post.category}</span>
                        <span className="metadata-pill"><User size={14}/> {post.author}</span>
                    </div>

                    <h1 className="article-title">{post.title}</h1>
                    <p className="article-lead">{post.excerpt}</p>
                </motion.div>

                <motion.div 
                    className="article-body glass-panel"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="article-visual-header" style={{ background: `linear-gradient(135deg, ${post.color}, transparent)` }}>
                        {post.icon}
                    </div>
                    
                    <div className="article-prose">
                        {renderContent()}
                    </div>
                </motion.div>
            </div>
        </article>
    );
};

export default ArticleTemplate;
