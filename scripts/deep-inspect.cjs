const { chromium } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

const viewsToInspect = [
  { name: 'Landing Page', url: '/' },
  { name: 'Landing Section', url: '/map?section=landing' },
  { name: 'Services Section', url: '/map?section=services' },
  { name: 'Journey Overview', url: '/map?section=journey' },
  // All 15 levels
  ...Array.from({ length: 15 }, (_, i) => ({
    name: `Stage Level ${i + 1} (axes)`,
    url: `/map?section=journey&level=${i + 1}&sub=axes`
  })),
  ...Array.from({ length: 15 }, (_, i) => ({
    name: `Stage Level ${i + 1} (pedagogy)`,
    url: `/map?section=journey&level=${i + 1}&sub=pedagogy`
  })),
  { name: 'Customer Reviews Page', url: '/reviews' }
];

async function runDeepInspection() {
  console.log(`Starting deep inspection against ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });

  const allIssues = [];

  for (const item of viewsToInspect) {
    const page = await context.newPage();
    const networkFailures = [];
    const consoleErrors = [];

    page.on('response', (res) => {
      if (res.status() >= 400) {
        networkFailures.push({ url: res.url(), status: res.status() });
      }
    });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    try {
      await page.goto(`${BASE_URL}${item.url}`, { waitUntil: 'networkidle', timeout: 15000 });
      // wait extra 500ms for dynamic rendering
      await page.waitForTimeout(500);

      // Check overflow
      const overflowData = await page.evaluate(() => {
        const docElem = document.documentElement;
        const body = document.body;
        const scrollWidth = Math.max(docElem.scrollWidth, body.scrollWidth);
        const clientWidth = docElem.clientWidth;
        const windowWidth = window.innerWidth;
        const hasOverflow = scrollWidth > windowWidth;

        // Find elements that overflow if any
        let overflowingSelectors = [];
        if (hasOverflow) {
          const allElements = document.querySelectorAll('*');
          allElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.right > windowWidth + 5 || rect.left < -5) {
              const tag = el.tagName.toLowerCase();
              const cls = (typeof el.className === 'string' ? el.className.split(' ').slice(0, 3).join('.') : '');
              overflowingSelectors.push(`${tag}.${cls}: left=${Math.round(rect.left)}, right=${Math.round(rect.right)}`);
            }
          });
        }

        return {
          scrollWidth,
          clientWidth,
          windowWidth,
          hasOverflow,
          overflowingSelectors: overflowingSelectors.slice(0, 5)
        };
      });

      const issueCount = networkFailures.length + consoleErrors.length + (overflowData.hasOverflow ? 1 : 0);
      if (issueCount > 0) {
        allIssues.push({
          view: item.name,
          url: item.url,
          networkFailures,
          consoleErrors,
          overflowData
        });
        console.log(`❌ [${item.name}] ISSUES DETECTED:`);
        if (networkFailures.length) console.log(`   Network 4xx/5xx:`, networkFailures);
        if (consoleErrors.length) console.log(`   Console Errors:`, consoleErrors);
        if (overflowData.hasOverflow) {
          console.log(`   Horizontal Overflow: scrollWidth=${overflowData.scrollWidth} > windowWidth=${overflowData.windowWidth}`);
          console.log(`   Culprits:`, overflowData.overflowingSelectors);
        }
      } else {
        console.log(`✅ [${item.name}] Clean (scrollWidth: ${overflowData.scrollWidth}px)`);
      }
    } catch (err) {
      console.log(`💥 [${item.name}] Exception: ${err.message}`);
      allIssues.push({
        view: item.name,
        url: item.url,
        exception: err.message
      });
    } finally {
      await page.close();
    }
  }

  await browser.close();

  console.log('\n=============================================');
  console.log(`Inspection complete. Total issues found across views: ${allIssues.length}`);
  console.log('=============================================');
}

runDeepInspection().catch(console.error);

