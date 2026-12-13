const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const OUT_DIR = path.join(__dirname, 'screenshots');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const pagesToCapture = [
  { name: '1_landing', url: '/' },
  { name: '2_services', url: '/map?section=services' },
  { name: '3_journey_overview', url: '/map?section=journey' },
  { name: '4_stage_1', url: '/map?section=journey&level=1&sub=axes' },
  { name: '5_stage_7', url: '/map?section=journey&level=7&sub=axes' },
  { name: '7_reviews', url: '/reviews' }
];

async function captureScreenshots() {
  console.log(`Capturing screenshots from ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });

  for (const item of pagesToCapture) {
    const page = await context.newPage();
    try {
      await page.goto(`${BASE_URL}${item.url}`, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(800);
      const filePath = path.join(OUT_DIR, `${item.name}.png`);
      await page.screenshot({ path: filePath, fullPage: false });
      console.log(`Saved screenshot: ${filePath}`);
    } catch (e) {
      console.error(`Failed ${item.name}: ${e.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log('Capture finished.');
}

captureScreenshots().catch(console.error);

