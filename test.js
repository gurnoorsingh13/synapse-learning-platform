const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Capture console messages
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    
    // Capture page errors (unhandled exceptions)
    page.on('pageerror', error => console.error('PAGE ERROR:', error.message));

    // Capture failed requests (e.g. 404s for modules)
    page.on('requestfailed', request => {
      console.error('REQUEST FAILED:', request.url(), request.failure().errorText);
    });
    
    page.on('response', response => {
      if (!response.ok()) {
        console.error('RESPONSE ERROR:', response.url(), response.status());
      }
    });

    console.log('Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 10000 });
    
    console.log('Done checking.');
    await browser.close();
  } catch (err) {
    console.error('Script failed:', err);
    process.exit(1);
  }
})();
