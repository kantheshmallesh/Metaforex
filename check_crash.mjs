import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('Browser Error:', msg.text());
    }
  });
  
  page.on('pageerror', error => {
    console.log('React PageError:', error.message);
  });
  
  try {
    await page.goto('http://localhost:5174/');
    await page.waitForTimeout(2000);
  } catch (err) {
    console.log('Navigation Error:', err.message);
  }
  
  await browser.close();
})();
