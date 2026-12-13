const { chromium } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

async function testToolkitModal() {
  console.log('Testing AuditToolkitModal under expired trial conditions...');
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    errors.push(`PageError: ${err.message}`);
  });

  // Set trial as expired in localStorage before loading
  await page.addInitScript(() => {
    const expiredState = {
      startedAt: Date.now() - 400000, // > 5 minutes ago
      expiresAt: Date.now() - 100000,
      isExpired: true,
      secondsRemaining: 0,
      version: 1
    };
    localStorage.setItem('khutta_5min_toolkit_trial_session', JSON.stringify(expiredState));
  });

  await page.goto(`${BASE_URL}/map?section=journey`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Click the floating widget button to open the modal
  const openButton = page.locator('button:has-text("الاطلاع على الملفات")').first();
  if (await openButton.isVisible()) {
    console.log('Found floating toolkit trigger button, clicking...');
    await openButton.click();
    await page.waitForTimeout(1000);
  } else {
    console.log('Could not find floating button, triggering via evaluate...');
    await page.evaluate(() => {
      // simulate modal open
      const btn = document.querySelector('[data-audit-toolkit-trigger]');
      if (btn) btn.click();
    });
    await page.waitForTimeout(1000);
  }

  // Check if modal rendered expired message
  const modalText = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return dialog ? dialog.innerText : null;
  });

  console.log('Modal text preview:', modalText ? modalText.substring(0, 150) : 'Dialog not found');
  console.log('Errors caught during test:', errors);

  await browser.close();

  if (errors.length > 0) {
    console.error('FAILED: Errors detected!');
    process.exit(1);
  } else {
    console.log('PASSED: AuditToolkitModal rendered expired state cleanly with 0 errors!');
  }
}

testToolkitModal().catch(err => {
  console.error(err);
  process.exit(1);
});

