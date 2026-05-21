const puppeteer = require('puppeteer');

(async () => {
  let browser;
  try {
    console.log('Launching browser...');
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Track errors & console
    const pageErrors = [];
    const consoleLogs = [];
    
    page.on('pageerror', error => {
      console.error('🔴 PAGE ERROR DETECTED:', error.message);
      pageErrors.push(error.message);
    });
    
    page.on('console', msg => {
      consoleLogs.push(msg.text());
      console.log('PAGE LOG:', msg.text());
    });

    page.on('requestfailed', request => {
      console.error('🔴 REQUEST FAILED:', request.url(), request.failure().errorText);
    });

    console.log('Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 15000 });
    
    // Wait for the hero section to load
    await page.waitForSelector('#hero', { timeout: 5000 });
    console.log('✅ Hero section found.');

    // 1. Click a Navigation Link (e.g. "ML Universe")
    console.log('Testing Navigation...');
    const mlLink = await page.waitForSelector('a[data-target="s4"]', { timeout: 3000 });
    if (mlLink) {
      await page.evaluate(el => el.scrollIntoView({ block: 'center' }), mlLink);
      await new Promise(r => setTimeout(r, 500));
      await page.evaluate(el => el.click(), mlLink);
      console.log('✅ Clicked ML Universe nav link.');
    } else {
      throw new Error('ML Universe link not found');
    }

    await new Promise(r => setTimeout(r, 2000));

    // 2. Open an App Card (e.g., popup-system)
    console.log('Testing Popup System...');
    const youtubeCard = await page.waitForSelector('[data-action="open-popup"][data-popup="youtube"]', { timeout: 3000 });
    if (youtubeCard) {
      await page.evaluate(el => el.scrollIntoView({ block: 'center' }), youtubeCard);
      await new Promise(r => setTimeout(r, 500));
      await page.evaluate(el => el.click(), youtubeCard);
      await page.waitForSelector('.popup-bg', { visible: true, timeout: 3000 });
      console.log('✅ Youtube App Card popup opened.');
      
      // Close the popup
      const closeBtn = await page.waitForSelector('button.popup-close', { timeout: 3000 });
      await page.evaluate(el => el.click(), closeBtn);
      console.log('✅ Youtube App Card popup closed.');
    } else {
      throw new Error('Youtube App Card button not found');
    }

    await new Promise(r => setTimeout(r, 1000));

    // 3. Open a Lab (e.g. Drawing Lab)
    console.log('Testing Lab System...');
    const drawingLabBtn = await page.waitForSelector('[data-action="open-lab"][data-lab="drawing"]', { timeout: 3000 });
    if (drawingLabBtn) {
      await page.evaluate(el => el.scrollIntoView({ block: 'center' }), drawingLabBtn);
      await new Promise(r => setTimeout(r, 500));
      await page.evaluate(el => el.click(), drawingLabBtn);
      await page.waitForSelector('#lab-modal', { visible: true, timeout: 3000 });
      console.log('✅ Drawing Lab modal opened.');

      // Close the lab
      const closeLabBtn = await page.waitForSelector('[data-action="close-lab"]', { timeout: 3000 });
      await page.evaluate(el => el.click(), closeLabBtn);
      console.log('✅ Drawing Lab modal closed.');
    } else {
      throw new Error('Drawing Lab button not found');
    }

    await new Promise(r => setTimeout(r, 1000));

    // 4. Test Ethics scenarios or Quiz click
    console.log('Testing Ethics Scenario choice...');
    const scenarioBtn = await page.waitForSelector('[data-action="pick-scenario"][data-choice="good"]', { timeout: 3000 });
    if (scenarioBtn) {
      await page.evaluate(el => el.scrollIntoView({ block: 'center' }), scenarioBtn);
      await new Promise(r => setTimeout(r, 500));
      await page.evaluate(el => el.click(), scenarioBtn);
      console.log('✅ Ethics Scenario choice clicked.');
    }

    // Final checks
    console.log('\n--- Test Run Summary ---');
    if (pageErrors.length > 0) {
      console.error(`❌ FAILED: ${pageErrors.length} unhandled page error(s) occurred!`);
      process.exit(1);
    } else {
      console.log('🏆 SUCCESS: No unhandled page exceptions or errors were detected during interaction!');
    }
    
  } catch (err) {
    console.error('❌ Integration test script encountered an error:', err.message);
    if (browser) {
      const page = (await browser.pages())[0];
      if (page) {
        await page.screenshot({ path: 'screenshot.png' });
        console.log('📸 Screenshot saved to screenshot.png');
      }
    }
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
})();
