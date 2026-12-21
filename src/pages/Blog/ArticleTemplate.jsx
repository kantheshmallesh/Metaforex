import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../../components/SEO';
import ParticleWave from '../../components/ParticleWave';
import { BLOG_POSTS } from './BlogData.jsx';
import './ArticleTemplate.css';

// Import raw content payload components
const ArticleLRS = React.lazy(() => import('./Articles/ArticleLRS'));
const ArticleForexCard = React.lazy(() => import('./Articles/ArticleForexCard'));
const ArticleVisa = React.lazy(() => import('./Articles/ArticleVisa'));
const ArticleSchengen = React.lazy(() => import('./Articles/ArticleSchengen'));
const ArticleCorporateForex = React.lazy(() => import('./Articles/ArticleCorporateForex'));
const ArticleNreNro = React.lazy(() => import('./Articles/ArticleNreNro'));
const ArticlePassportTatkaal = React.lazy(() => import('./Articles/ArticlePassportTatkaal'));
const ArticlePassportRenewal = React.lazy(() => import('./Articles/ArticlePassportRenewal'));
const ArticleTravelInsurance = React.lazy(() => import('./Articles/ArticleTravelInsurance'));
const ArticleImmigrationStudents = React.lazy(() => import('./Articles/ArticleImmigrationStudents'));
const ArticleForexExchange = React.lazy(() => import('./Articles/ArticleForexExchange'));
const ArticleGroupTours = React.lazy(() => import('./Articles/ArticleGroupTours'));
const ArticleDubaiUAEVisa = React.lazy(() => import('./Articles/ArticleDubaiUAEVisa'));
const ArticleMEAApostille = React.lazy(() => import('./Articles/ArticleMEAApostille'));
const ArticleAirportVsFFMC = React.lazy(() => import('./Articles/ArticleAirportVsFFMC'));
const ArticleTCSOnForex = React.lazy(() => import('./Articles/ArticleTCSOnForex'));
const ArticleJapanVisa = React.lazy(() => import('./Articles/ArticleJapanVisa'));
const ArticleBestTimeFlights = React.lazy(() => import('./Articles/ArticleBestTimeFlights'));
const ArticleEuropeMoneyGuide = React.lazy(() => import('./Articles/ArticleEuropeMoneyGuide'));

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
                "url": "https://metaforex.in/logo-icon.png"
            }
        },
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
                        <React.Suspense fallback={<p>Loading article...</p>}>{renderContent()}</React.Suspense>
                    </div>
                </motion.div>
            </div>
        </article>
    );
};

export default ArticleTemplate;
