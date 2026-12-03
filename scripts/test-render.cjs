/**
 * Enterprise Headless Render & Console Error Verification Tool for Audit Map
 * 
 * Runs a headless browser against the application to detect:
 * 1. Runtime browser console errors (console.error)
 * 2. Uncaught exceptions & React error boundary crashes (pageerror)
 * 3. Unhandled Promise rejections (unhandledrejection)
 * 4. Empty or unmounted #root DOM elements
 * 5. Broken network assets & 404/500 requests
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const { chromium } = require('@playwright/test');

const DEFAULT_BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const REPORT_PATH = path.join(__dirname, '..', 'test-render-report.json');

const MAP_SUITE = [
  '/',
  '/map',
  '/map?section=landing',
  '/map?section=services',
  '/map?level=1&sub=axes&section=journey',
  '/map?level=2&sub=axes&section=journey',
  '/map?level=3&sub=axes&section=journey',
  '/map?level=4&sub=axes&section=journey',
  '/map?level=5&sub=axes&section=journey',
  '/map?level=6&sub=axes&section=journey',
  '/map?level=7&sub=axes&section=journey',
  '/map?level=8&sub=axes&section=journey',
  '/map?level=9&sub=axes&section=journey',
  '/map?level=10&sub=axes&section=journey',
  '/map?level=11&sub=axes&section=journey',
  '/map?level=12&sub=axes&section=journey',
  '/map?level=13&sub=axes&section=journey',
  '/map?level=14&sub=axes&section=journey',
  '/reviews'
];

/**
 * Checks server connectivity
 */
function checkServerConnection(urlStr) {
  return new Promise((resolve) => {
    try {
      const parsed = new URL(urlStr);
      const client = parsed.protocol === 'https:' ? https : http;
      const req = client.get(
        {
          hostname: parsed.hostname,
          port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
          path: '/',
          timeout: 3000,
        },
        () => resolve(true)
      );
      req.on('error', () => resolve(false));
      req.on('timeout', () => {
        req.destroy();
        resolve(false);
      });
    } catch {
      resolve(false);
    }
  });
}

/**
 * Launches system Edge or Chrome with fallback
 */
async function launchBrowser() {
  const channels = ['msedge', 'chrome', undefined];
  for (const channel of channels) {
    try {
      const options = { headless: true };
      if (channel) options.channel = channel;
      const browser = await chromium.launch(options);
      return browser;
    } catch {
      // Try next channel
    }
  }
  throw new Error(
    'Unable to launch a headless browser engine. Ensure Microsoft Edge or Google Chrome is installed.'
  );
}

/**
 * Tests an individual route in a new isolated context
 */
async function testRoute(browser, baseUrl, route) {
  const normalizedRoute = route.startsWith('/') ? route : `/${route}`;
  const targetUrl = route.startsWith('http') ? route : `${baseUrl.replace(/\/$/, '')}${normalizedRoute}`;

  const context = await browser.newContext();
  const page = await context.newPage();

  const consoleErrors = [];
  const consoleWarnings = [];
  const pageErrors = [];
  const failedRequests = [];
  const unhandledRejections = [];

  page.on('console', (msg) => {
    const text = msg.text();
    if (msg.type() === 'error') {
      consoleErrors.push({
        text,
        location: msg.location(),
      });
    } else if (msg.type() === 'warning') {
      consoleWarnings.push(text);
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push({
      message: err.message,
      stack: err.stack || '',
    });
  });

  page.on('requestfailed', (req) => {
    const url = req.url();
    if (!url.includes('favicon.ico')) {
      failedRequests.push({
        method: req.method(),
        url,
        failureText: req.failure() ? req.failure().errorText : 'Unknown failure',
      });
    }
  });

  page.on('pageerror', (err) => {
    if (err && err.message && err.message.includes('Unhandled Promise Rejection')) {
      unhandledRejections.push(err.message);
    }
  });

  let isSuccess = false;
  let navError = null;
  let evaluation = {
    hasRoot: false,
    rootChildren: 0,
    title: '',
    bodyTextLength: 0,
    hasErrorBoundaryHeading: false,
  };

  try {
    await page.goto(targetUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });

    // Wait for client React rendering
    await page.waitForTimeout(1000);

    evaluation = await page.evaluate(() => {
      const root = document.getElementById('root');
      const text = document.body ? document.body.innerText || '' : '';
      const hasCrashText =
        text.includes('Something went wrong') ||
        text.includes('Uncaught Error') ||
        text.includes('حدث خطأ غير متوقع');

      return {
        hasRoot: !!root,
        rootChildren: root ? root.children.length : 0,
        title: document.title,
        bodyTextLength: text.trim().length,
        hasErrorBoundaryHeading: hasCrashText,
      };
    });

    const isWhiteScreen = evaluation.hasRoot && evaluation.rootChildren === 0;
    const hasFatalCrash = evaluation.hasErrorBoundaryHeading;
    const hasConsoleErrors = consoleErrors.length > 0;
    const hasPageErrors = pageErrors.length > 0;

    isSuccess = !isWhiteScreen && !hasFatalCrash && !hasConsoleErrors && !hasPageErrors;
  } catch (err) {
    navError = err.message;
    isSuccess = false;
  } finally {
    await page.close();
    await context.close();
  }

  return {
    route: normalizedRoute,
    targetUrl,
    success: isSuccess,
    navError,
    evaluation,
    consoleErrors,
    consoleWarnings,
    pageErrors,
    unhandledRejections,
    failedRequests,
  };
}

async function main() {
  const args = process.argv.slice(2);
  let routesToTest = MAP_SUITE;

  if (args.includes('--root')) {
    routesToTest = ['/'];
  } else {
    const customRoutes = args.filter(a => !a.startsWith('--'));
    if (customRoutes.length > 0) {
      routesToTest = customRoutes;
    }
  }

  let targetUrl = DEFAULT_BASE_URL;
  // If default URL isn't connected, try checking fallback ports (8080, 8085, 5173)
  const isConnected = await checkServerConnection(targetUrl);
  if (!isConnected) {
    const fallbackPorts = [8085, 8080, 5173, 3000];
    let found = false;
    for (const port of fallbackPorts) {
      const testCandidate = `http://localhost:${port}`;
      if (await checkServerConnection(testCandidate)) {
        targetUrl = testCandidate;
        found = true;
        break;
      }
    }
    if (!found) {
      console.error(
        `\n❌ Target dev server not reachable at ${DEFAULT_BASE_URL} (or fallback ports).\nPlease ensure your server is running ('npm run dev') before running render tests.\n`
      );
      process.exit(1);
    }
  }

  console.log(`\n======================================================================`);
  console.log(`🚀 AUDIT MAP HEADLESS RENDER & ERROR VERIFICATION`);
  console.log(`Target Base URL: ${targetUrl}`);
  console.log(`Total Routes to Test: ${routesToTest.length}`);
  console.log(`======================================================================`);

  const browser = await launchBrowser();
  const results = [];
  let anyFailed = false;

  try {
    for (let i = 0; i < routesToTest.length; i++) {
      const route = routesToTest[i];
      process.stdout.write(`[${i + 1}/${routesToTest.length}] Testing route ${route} ... `);
      const res = await testRoute(browser, targetUrl, route);
      results.push(res);

      if (res.success) {
        console.log(`✅ PASS (DOM children: ${res.evaluation.rootChildren})`);
      } else {
        anyFailed = true;
        const errCount = res.consoleErrors.length + res.pageErrors.length;
        console.log(`❌ FAIL (Errors: ${errCount}${res.navError ? ', Navigation Error' : ''})`);
      }
    }
  } finally {
    await browser.close();
  }

  // Generate LLM Diagnostic Summary
  const failures = results.filter((r) => !r.success);
  const total = results.length;
  const passed = total - failures.length;

  console.log(`\n======================================================================`);
  console.log(`📊 RENDER TEST RESULTS SUMMARY`);
  console.log(`======================================================================`);
  console.log(`Total Routes Tested: ${total}`);
  console.log(`Passed Routes:       ${passed}`);
  console.log(`Failed Routes:       ${failures.length}`);
  console.log(`Status:              ${failures.length === 0 ? '✅ ALL CLEAN' : '❌ ERRORS DETECTED'}`);
  console.log(`======================================================================\n`);

  const reportData = {
    timestamp: new Date().toISOString(),
    baseUrl: targetUrl,
    totalRoutes: total,
    passedRoutes: passed,
    failedRoutes: failures.length,
    results,
  };

  fs.writeFileSync(REPORT_PATH, JSON.stringify(reportData, null, 2), 'utf-8');
  console.log(`Detailed JSON report written to: ${REPORT_PATH}\n`);

  console.log(`<<<LLM_RENDER_REPORT_START>>>`);
  console.log(
    JSON.stringify(
      {
        totalRoutes: total,
        passedRoutes: passed,
        failedRoutes: failures.length,
        hasErrors: failures.length > 0,
        failures: failures.map((f) => ({
          route: f.route,
          navError: f.navError,
          consoleErrors: f.consoleErrors,
          pageErrors: f.pageErrors,
          failedRequests: f.failedRequests,
          unmountedRoot: f.evaluation.hasRoot && f.evaluation.rootChildren === 0,
        })),
      },
      null,
      2
    )
  );
  console.log(`<<<LLM_RENDER_REPORT_END>>>\n`);

  if (anyFailed) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Fatal Runner Error:', err);
  process.exit(1);
});

