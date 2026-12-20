const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();
        
        page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
        page.on('pageerror', err => console.log('CRITICAL PAGE ERROR:', err.message));
        
        page.on('response', response => {
            if (!response.ok()) {
                console.log('FAILED RESOURCE:', response.status(), response.url());
            }
        });

        console.log("Navigating to http://localhost:5174/...");
        const response = await page.goto('http://localhost:5174/', { waitUntil: 'networkidle0', timeout: 15000 });
        console.log("Status:", response.status());
        
        await new Promise(r => setTimeout(r, 2000)); // Wait to see if React crashes after mount
        await browser.close();
    } catch (e) {
        console.error("Puppeteer Script Error:", e);
    }
})();
