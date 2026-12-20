import React from 'react';
import { Helmet } from 'react-helmet-async';

// Meta Forex Organization entity — used in every page's JSON-LD
const ORGANIZATION_SCHEMA = {
    "@context": "https://schema.org",
    "@type": ["Organization", "FinancialService", "LocalBusiness"],
    "@id": "https://metaforex.in/#organization",
    "name": "Meta Forex",
    "legalName": "Meta Forex",
    "alternateName": ["MetaForex", "Meta Forex Bengaluru", "Meta Forex NR Colony"],
    "url": "https://metaforex.in",
    "logo": {
        "@type": "ImageObject",
        "url": "https://metaforex.in/logo-icon.png",
        "width": 192,
        "height": 192
    },
    "image": "https://metaforex.in/meta-forex-social-share.jpg",
    "description": "RBI-Authorized Full Fledged Money Changer (FFMC) in Bengaluru. Premium Foreign Currency Exchange (50+ currencies), Zero-Markup Multi-Currency Forex Cards, LRS Outward Remittance, Air Ticketing, and Visa Assistance.",
    "telephone": ["+919845357630", "+918073574251", "+918035912707"],
    "email": "exchange@metaforex.in",
    "priceRange": "$$",
    "currenciesAccepted": "INR",
    "paymentAccepted": "Cash, NEFT, RTGS, UPI",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "#15/1, 2nd Main Road, 7th Cross, N.R Colony",
        "addressLocality": "Basavanagudi",
        "addressRegion": "Karnataka",
        "postalCode": "560004",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 12.934533,
        "longitude": 77.561570
    },
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:30",
            "closes": "18:30"
        }
    ],
    "areaServed": [
        { "@type": "City", "name": "Bengaluru" },
        { "@type": "State", "name": "Karnataka" },
        { "@type": "Country", "name": "India" }
    ],
    "knowsAbout": [
        "Foreign Currency Exchange", "Forex Cards", "LRS Remittance",
        "Air Ticketing", "Visa Assistance", "Travel Insurance",
        "Passport Assistance", "Certificate Attestation"
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Meta Forex Service Catalog",
        "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Currency Exchange", "url": "https://metaforex.in/forex/exchange" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Forex Cards", "url": "https://metaforex.in/forex/cards" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Outward Remittance (LRS)", "url": "https://metaforex.in/forex/remittance" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Air Ticketing", "url": "https://metaforex.in/travel/air-ticketing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Visa Assistance", "url": "https://metaforex.in/travel/visa" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Travel Insurance", "url": "https://metaforex.in/travel/insurance" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Passport Assistance", "url": "https://metaforex.in/travel/passport" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Certificate Attestation", "url": "https://metaforex.in/travel/attestation" } }
        ]
    },
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "184",
        "bestRating": "5",
        "worstRating": "1"
    },
    "sameAs": [
        "https://www.instagram.com/metaforex",
        "https://www.linkedin.com/company/metaforex",
        "https://g.co/kgs/metaforex"
    ],
    "founder": [
        {
            "@type": "Person",
            "name": "Kanthesh",
            "jobTitle": "Founder & Director",
            "worksFor": { "@id": "https://metaforex.in/#organization" }
        }
    ]
};

const SEO = ({ title, description, name, type, url, keywords, image, schemaMarkup, speakableContent }) => {
    const defaultMetaImage = "https://metaforex.in/meta-forex-social-share.jpg";
    const graphImage = image || defaultMetaImage;
    const pageUrl = url || 'https://metaforex.in';

    // WebPage schema — tells AI engines exactly what this page is about
    const webPageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "name": title,
        "description": description,
        "isPartOf": { "@id": "https://metaforex.in/#website" },
        "about": { "@id": "https://metaforex.in/#organization" },
        "inLanguage": "en-IN",
        "dateModified": new Date().toISOString().split('T')[0],
        // Speakable schema — marks text for Google Assistant / voice search
        ...(speakableContent ? {
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": speakableContent
            }
        } : {})
    };

    // Build breadcrumb from URL segments
    const buildBreadcrumbs = (pageUrl) => {
        if (!pageUrl || pageUrl === 'https://metaforex.in') return null;
        const path = pageUrl.replace('https://metaforex.in', '');
        const segments = path.split('/').filter(Boolean);
        if (segments.length === 0) return null;

        const items = [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metaforex.in" }
        ];

        let builtPath = 'https://metaforex.in';
        segments.forEach((seg, i) => {
            builtPath += `/${seg}`;
            const label = seg
                .split('-')
                .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' ');
            items.push({
                "@type": "ListItem",
                "position": i + 2,
                "name": i === segments.length - 1 ? title.split('|')[0].trim() : label,
                "item": builtPath
            });
        });

        return {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": items
        };
    };

    const breadcrumbSchema = buildBreadcrumbs(pageUrl);

    return (
        <Helmet>
            {/* Standard meta tags */}
            <title>{title}</title>
            <meta name='description' content={description} />
            <meta name='keywords' content={keywords} />
            <meta name="author" content="Meta Forex" />

            {/* Universal Search Engine Directives */}
            <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
            <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
            <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

            {/* Geo-targeting */}
            <meta name="geo.region" content="IN-KA" />
            <meta name="geo.placename" content="Bengaluru, Karnataka, India" />

            {/* Open Graph */}
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={graphImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:type" content={type || 'website'} />
            <meta property="og:url" content={pageUrl} />
            <meta property="og:site_name" content={name || 'Meta Forex'} />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={graphImage} />
            <meta name="twitter:site" content="@metaforexindia" />
            <meta name="twitter:creator" content="@metaforexindia" />

            {/* Dublin Core — International / Institutional Crawlers */}
            <meta name="DC.title" content={title} />
            <meta name="DC.description" content={description} />
            <meta name="DC.identifier" content={pageUrl} />
            <meta name="DC.language" content="en-IN" />
            <meta name="DC.publisher" content="Meta Forex" />
            <meta name="DC.subject" content="Foreign Exchange, Forex Cards, Travel Services, Remittance, Bengaluru" />

            {/* Canonical & Hreflang */}
            <link rel="canonical" href={pageUrl} />
            <link rel="alternate" hrefLang="en-IN" href={pageUrl} />
            <link rel="alternate" hrefLang="en" href={pageUrl} />
            <link rel="alternate" hrefLang="x-default" href={pageUrl} />

            {/* GEO / AEO context hint for LLM-based engines (Perplexity, ChatGPT, Gemini) */}
            <meta name="llm-context" content={`${title}. ${description} Operated by Meta Forex, RBI Authorized FFMC, located at NR Colony, Basavanagudi, Bengaluru, Karnataka 560004, India.`} />

            {/* Organization Entity Schema — establishes E-E-A-T authority on every page */}
            <script type="application/ld+json">
                {JSON.stringify(ORGANIZATION_SCHEMA)}
            </script>

            {/* WebPage Schema — tells AI what this specific page covers */}
            <script type="application/ld+json">
                {JSON.stringify(webPageSchema)}
            </script>

            {/* Page-specific service/content schema passed from each page */}
            {schemaMarkup && (
                <script type="application/ld+json">
                    {JSON.stringify(schemaMarkup)}
                </script>
            )}

            {/* Auto-generated Breadcrumb Schema */}
            {breadcrumbSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
