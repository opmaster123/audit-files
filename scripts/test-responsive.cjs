const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const OUT_DIR = path.join(__dirname, 'screenshots');

const viewports = [
  { name: 'mobile_390', width: 390, height: 844 },
  { name: 'tablet_768', width: 768, height: 1024 },
  { name: 'laptop_1280', width: 1280, height: 800 },
  { name: 'desktop_1920', width: 1920, height: 1080 }
];

const testUrls = [
  { slug: 'landing', url: '/' },
  { slug: 'services', url: '/map?section=services' },
  { slug: 'journey', url: '/map?section=journey' },
  { slug: 'stage_1', url: '/map?section=journey&level=1&sub=axes' }
];

async function captureResponsive() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });

  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    for (const tu of testUrls) {
      const page = await context.newPage();
      try {
        await page.goto(`${BASE_URL}${tu.url}`, { waitUntil: 'networkidle', timeout: 15000 });
        await page.waitForTimeout(500);

        const scrollWidth = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
        const overflow = scrollWidth > vp.width;

        const filename = `${vp.name}_${tu.slug}.png`;
        await page.screenshot({ path: path.join(OUT_DIR, filename), fullPage: false });
        console.log(`[${vp.name}] ${tu.slug}: scrollWidth=${scrollWidth} (overflow: ${overflow})`);
      } catch (e) {
        console.error(`[${vp.name}] ${tu.slug} error: ${e.message}`);
      } finally {
        await page.close();
      }
    }
    await context.close();
  }

  await browser.close();
  console.log('Responsive test finished.');
}

captureResponsive().catch(console.error);

