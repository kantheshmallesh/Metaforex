const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const PORT = 9000;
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
        console.error('⚠️ Could not extract blog routes for prerendering:', e.message);
    }
    return [];
}

const blogRoutes = getBlogRoutes();
const routes = [...baseRoutes, ...blogRoutes];

// Simple static server using native node modules (zero dependencies)
function startServer() {
    return http.createServer((req, res) => {
        let filePath = path.join(DIST_DIR, req.url === '/' ? 'index.html' : req.url);
        
        // Handle SPA routing fallback (return index.html if file not found)
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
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
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`);
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(data);
            }
        });
    }).listen(PORT);
}

(async () => {
    console.log('🚀 Starting local static server...');
    const server = startServer();
    console.log(`📡 Server running on http://localhost:${PORT}`);

    let browser;
    try {
        console.log('🤖 Launching Puppeteer...');
        browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();

        for (const route of routes) {
            console.log(`Prerendering page: ${route}...`);
            const url = `http://localhost:${PORT}${route}`;
            
            await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
            await new Promise(r => setTimeout(r, 1500)); // wait for React effects

            const html = await page.content();

            // Resolve file paths
            let outputFilePath;
            if (route === '/') {
                outputFilePath = path.join(DIST_DIR, 'index.html');
            } else {
                const routeDir = path.join(DIST_DIR, route);
                if (!fs.existsSync(routeDir)) {
                    fs.mkdirSync(routeDir, { recursive: true });
                }
                outputFilePath = path.join(routeDir, 'index.html');
            }

            fs.writeFileSync(outputFilePath, html, 'utf-8');
            console.log(`  ✓ Saved static HTML to: ${path.relative(__dirname, outputFilePath)}`);
        }

        console.log(`✨ All ${routes.length} pages prerendered successfully!`);

    } catch (err) {
        console.error('❌ Prerendering Error:', err);
    } finally {
        if (browser) await browser.close();
        server.close();
        console.log('🛑 Local server stopped.');
    }
})();
