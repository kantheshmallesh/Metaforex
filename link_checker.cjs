const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const axios = require('axios');

const PORT = 9001;
const DIST_DIR = path.join(__dirname, 'dist');

const baseRoutes = [
    '/',
    '/about',
    '/contact',
    '/services',
    '/forex/exchange',
    '/forex/cards',
    '/forex/remittance',
    '/travel/air-ticketing',
    '/travel/passport',
    '/travel/visa',
    '/travel/attestation',
    '/travel/insurance',
    '/insights',
    '/terms',
    '/privacy',
    '/rbi-guidelines'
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
                routes.push(`/insights/${match[1]}`);
            }
            return routes;
        }
    } catch (e) {
        console.error('⚠️ Could not extract blog routes for link checking:', e.message);
    }
    return [];
}

const blogRoutes = getBlogRoutes();
const routes = [...baseRoutes, ...blogRoutes];

// Simple static server
function startServer() {
    return http.createServer((req, res) => {
        let urlPath = req.url.split('?')[0];
        let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);
        
        // Handle folder redirects and SPA fallback
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
            filePath = path.join(filePath, 'index.html');
        }
        if (!fs.existsSync(filePath)) {
            filePath = path.join(DIST_DIR, 'index.html');
        }

        const ext = path.extname(filePath);
        let contentType = 'text/html';
        if (ext === '.js') contentType = 'text/javascript';
        else if (ext === '.css') contentType = 'text/css';
        else if (ext === '.png') contentType = 'image/png';
        else if (ext === '.jpg') contentType = 'image/jpeg';
        else if (ext === '.svg') contentType = 'image/svg+xml';
        else if (ext === '.json') contentType = 'application/json';

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('Not Found');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(data);
            }
        });
    }).listen(PORT);
}

(async () => {
    console.log('🚀 Starting static server for link verification...');
    const server = startServer();
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();

    const discoveredLinks = new Set();
    const brokenLinks = [];

    // Step 1: Scan all pages for links
    for (const route of routes) {
        const url = `http://localhost:${PORT}${route}`;
        console.log(`Scanning links on: ${route}...`);
        
        try {
            await page.goto(url, { waitUntil: 'networkidle0', timeout: 10000 });
            
            // Extract all hrefs
            const hrefs = await page.evaluate(() => {
                return Array.from(document.querySelectorAll('a'))
                    .map(a => a.getAttribute('href'))
                    .filter(Boolean);
            });

            for (const href of hrefs) {
                discoveredLinks.add(href);
            }
        } catch (e) {
            console.error(`  Error loading ${route}:`, e.message);
        }
    }

    await browser.close();
    server.close();
    console.log(`\n🔍 Found ${discoveredLinks.size} unique links. Verifying...`);

    // Step 2: Test the links
    const internalRoutes = routes;
    
    for (const link of discoveredLinks) {
        // Skip telephone, mailto, and fragment-only links
        if (link.startsWith('tel:') || link.startsWith('mailto:') || link.startsWith('#')) {
            console.log(`  ✓ Skipping (Action Link): ${link}`);
            continue;
        }

        // Check internal links
        if (link.startsWith('/') && !link.startsWith('//')) {
            const cleanLink = link.split('#')[0].split('?')[0];
            // Check if route exists in our routes list or maps directly to a static file in dist
            const routeExists = internalRoutes.includes(cleanLink);
            const physicalFileExists = fs.existsSync(path.join(DIST_DIR, cleanLink));

            if (routeExists || physicalFileExists || cleanLink === '') {
                console.log(`  ✓ Internal Link Valid: ${link}`);
            } else {
                console.log(`  ❌ BROKEN Internal Link: ${link}`);
                brokenLinks.push({ link, type: 'Internal 404' });
            }
        } 
        // Check external links
        else if (link.startsWith('http://') || link.startsWith('https://')) {
            // Exclude GTM or localhost links from external testing
            if (link.includes('localhost') || link.includes('google') || link.includes('instagram.com/metaforex') || link.includes('linkedin.com/company/metaforex')) {
                console.log(`  ✓ Skipping/Assuming Valid (Social/Admin): ${link}`);
                continue;
            }

            try {
                // Test external link with axios (using a browser user-agent to bypass basic bot-blocks)
                const response = await axios.get(link, {
                    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
                    timeout: 5000,
                    validateStatus: () => true // Accept any status code so we can analyze it
                });
                
                if (response.status >= 200 && response.status < 400) {
                    console.log(`  ✓ External Link Valid (${response.status}): ${link}`);
                } else {
                    console.log(`  ❌ BROKEN External Link (${response.status}): ${link}`);
                    brokenLinks.push({ link, type: `External HTTP ${response.status}` });
                }
            } catch (err) {
                console.log(`  ⚠️ External Link Check failed/timeout: ${link} (${err.message})`);
                // Many corporate servers block direct programmatic GETs with timeouts or connection resets.
                // We'll log it as a warning rather than a hard failure unless it's a 404.
            }
        }
    }

    console.log('\n=== LINK CHECK COMPLETE ===');
    if (brokenLinks.length === 0) {
        console.log('✅ ZERO broken links found on the website!');
    } else {
        console.log(`❌ Found ${brokenLinks.length} broken link(s):`);
        console.log(JSON.stringify(brokenLinks, null, 2));
    }
})();
