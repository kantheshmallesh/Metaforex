/**
 * generate-sitemap.cjs
 * Post-build script: generates public/sitemap.xml with today's lastmod dates.
 * Run automatically via: npm run build
 */
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://metaforex.in';
const TODAY = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

// Base static routes with their SEO priority and change frequency
const staticRoutes = [
    // Core pages
    { path: '/',                      priority: '1.0', changefreq: 'daily',   lastmod: TODAY },
    { path: '/services',              priority: '0.9', changefreq: 'monthly', lastmod: TODAY },
    { path: '/about',                 priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
    { path: '/contact',              priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
    { path: '/insights',              priority: '0.8', changefreq: 'weekly',  lastmod: TODAY },

    // Forex Services (high commercial intent)
    { path: '/forex/exchange',        priority: '0.95', changefreq: 'daily',  lastmod: TODAY },
    { path: '/forex/cards',           priority: '0.9',  changefreq: 'weekly', lastmod: TODAY },
    { path: '/forex/remittance',      priority: '0.9',  changefreq: 'weekly', lastmod: TODAY },

    // Travel Services
    { path: '/travel/air-ticketing',  priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
    { path: '/travel/insurance',      priority: '0.8',  changefreq: 'weekly', lastmod: TODAY },
    { path: '/travel/visa',           priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
    { path: '/travel/passport',       priority: '0.75', changefreq: 'monthly', lastmod: TODAY },
    { path: '/travel/attestation',    priority: '0.75', changefreq: 'monthly', lastmod: TODAY },

    // Legal & Regulatory
    { path: '/rbi-guidelines',        priority: '0.65', changefreq: 'monthly', lastmod: TODAY },
    { path: '/terms',                 priority: '0.5',  changefreq: 'yearly',  lastmod: TODAY },
    { path: '/privacy',               priority: '0.5',  changefreq: 'yearly',  lastmod: TODAY },
];

// Dynamically extract blog post slugs from BlogData.jsx
function getBlogRoutes() {
    try {
        const blogDataPath = path.join(__dirname, 'src', 'pages', 'Blog', 'BlogData.jsx');
        if (fs.existsSync(blogDataPath)) {
            const content = fs.readFileSync(blogDataPath, 'utf-8');
            const slugRegex = /slug:\s*'([^']+)'/g;
            let match;
            const routes = [];
            while ((match = slugRegex.exec(content)) !== null) {
                routes.push({
                    path: `/insights/${match[1]}`,
                    priority: '0.7',
                    changefreq: 'monthly',
                    lastmod: TODAY
                });
            }
            return routes;
        }
    } catch (e) {
        console.error('⚠️ Could not extract blog routes for sitemap:', e.message);
    }
    return [];
}

const blogRoutes = getBlogRoutes();
const allRoutes = [...staticRoutes, ...blogRoutes];

function generateSitemap(routes) {
    const urlEntries = routes.map(route => `  <url>
    <loc>${BASE_URL}${route.path === '/' ? '' : route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries}
</urlset>`;
}

// Write to public/sitemap.xml (gets copied to dist/ by Vite automatically)
const publicDir = path.join(__dirname, 'public');
const outputPath = path.join(publicDir, 'sitemap.xml');

if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
}

const xml = generateSitemap(allRoutes);
fs.writeFileSync(outputPath, xml, 'utf-8');
console.log(`✅ Sitemap generated → public/sitemap.xml (${allRoutes.length} URLs, lastmod: ${TODAY})`);
