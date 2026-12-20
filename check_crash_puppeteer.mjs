import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('Browser Error:', msg.text());
    }
  });

  page.on('pageerror', err => {
    console.log('PageError:', err.toString());
  });

  try {
    await page.goto('http://localhost:5174/');
    await new Promise(r => setTimeout(r, 2000));
  } catch (err) {
    console.log('Navigation Error:', err.message);
  }
  
  await browser.close();
})();
