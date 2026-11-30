import { createServer } from 'node:http';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const DIST_DIR = join(ROOT, 'dist');
const ARTIFACTS_DIR = join(ROOT, '.qa-artifacts');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const ALL_ROUTES = [
  '/',
  '/products',
  '/products/tinku',
  '/products/notes',
  '/products/vault',
  '/products/nifty-tracker',
  '/products/stream-interface',
  '/about',
  '/privacy',
  '/contact',
];

const SCREENSHOT_MATRIX = [
  { route: '/', name: 'home-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/', name: 'home-desktop-dark', viewport: { width: 1440, height: 900 }, dark: true, reducedMotion: 'no-preference' },
  { route: '/', name: 'home-tablet-light', viewport: { width: 768, height: 1024 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/', name: 'home-mobile-light', viewport: { width: 375, height: 812 }, dark: false, reducedMotion: 'reduce' },
  { route: '/products', name: 'products-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/products', name: 'products-mobile-light', viewport: { width: 375, height: 812 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/products/tinku', name: 'tinku-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/products/tinku', name: 'tinku-mobile-light', viewport: { width: 375, height: 812 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/products/vault', name: 'vault-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/about', name: 'about-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/contact', name: 'contact-desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
  { route: '/contact', name: 'contact-mobile-light', viewport: { width: 375, height: 812 }, dark: false, reducedMotion: 'no-preference' },
];

const PERSONAL_IDENTITY_PATTERNS = [
  /shanmuganand/i,
  /tinkushanmu/i,
  /shanmuganand-profile/i,
  /chennai/i,
  /filmmak/i,
  /\/founder/i,
  /github\.com\/shan/i,
  /linkedin\.com/i,
  /instagram\.com/i,
];

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function checkNoPersonalIdentityLeaks(failures) {
  for (const file of collectHtmlFiles(DIST_DIR)) {
    const content = readFileSync(file, 'utf8');
    for (const pattern of PERSONAL_IDENTITY_PATTERNS) {
      if (pattern.test(content)) {
        failures.push(`Personal identity pattern ${pattern} leaked in built file ${file}`);
      }
    }
  }
}

function checkDubaiVisibility(failures) {
  const required = ['index.html', 'about/index.html', 'privacy/index.html', 'contact/index.html'];
  for (const rel of required) {
    const full = join(DIST_DIR, rel);
    if (!existsSync(full) || !/Dubai/i.test(readFileSync(full, 'utf8'))) {
      failures.push(`Expected "Dubai" location text in built file ${rel}`);
    }
  }
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safeRel = normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
      let target = join(DIST_DIR, safeRel === '/' ? 'index.html' : safeRel);

      if (existsSync(target) && statSync(target).isDirectory()) {
        target = join(target, 'index.html');
      } else if (!existsSync(target) && !extname(target)) {
        target = `${target}/index.html`;
      }

      if (!existsSync(target) || !statSync(target).isFile()) {
        const notFoundPage = join(DIST_DIR, '404.html');
        if (existsSync(notFoundPage)) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(readFileSync(notFoundPage));
          return;
        }
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }

      const ext = extname(target);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      });
      res.end(readFileSync(target));
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') {
        reject(new Error('Failed to bind static QA server'));
        return;
      }
      resolve({ server, port: addr.port });
    });
  });
}

async function auditRoute(browser, baseUrl, options, failures) {
  const { route, name, viewport, dark, reducedMotion, screenshot } = options;
  const context = await browser.newContext({ viewport, reducedMotion });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
  if (!response || response.status() >= 400) {
    failures.push(`${name} (${route}): HTTP ${response ? response.status() : 'no response'}`);
  }

  if (dark) {
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
    });
  }

  await page.evaluate(async () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 50));
    await document.fonts.ready;
  });

  const metrics = await page.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const brokenImages = Array.from(document.querySelectorAll('img')).filter(
      (img) => !img.complete || img.naturalWidth === 0,
    ).length;
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      brokenImages,
      title: document.title,
    };
  });

  if (screenshot) {
    await page.screenshot({ path: join(ARTIFACTS_DIR, `${name}.png`), fullPage: true });
  }

  await context.close();

  if (consoleErrors.length > 0) {
    failures.push(`${name}: console errors -> ${consoleErrors.join('; ')}`);
  }
  if (pageErrors.length > 0) {
    failures.push(`${name}: page errors -> ${pageErrors.join('; ')}`);
  }
  if (metrics.brokenImages > 0) {
    failures.push(`${name}: ${metrics.brokenImages} broken <img> elements`);
  }
  if (metrics.overflow) {
    failures.push(`${name}: horizontal overflow (${metrics.scrollWidth}px > ${metrics.innerWidth}px)`);
  }

  console.log(
    `QA [${name}] route=${route} overflow=${metrics.overflow} brokenImages=${metrics.brokenImages}`,
  );
}

async function runInteractionChecks(browser, baseUrl, failures) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });

  // 1. Scroll to TinkuLiveSpecimen and answer Q1 (7 + 5 = 12)
  const answerBtn = page.getByRole('button', { name: '12', exact: true });
  await answerBtn.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => !document.querySelector('astro-island[component-url*="TinkuLiveSpecimen"]')?.hasAttribute('ssr'),
  );
  await answerBtn.click();
  await page.getByText(/Spot on/i).waitFor({ timeout: 4000 });

  // 2. Toggle ThemeToggle
  const initialTheme = await page.evaluate(() =>
    document.documentElement.getAttribute('data-theme'),
  );
  await page.getByRole('button', { name: /Switch to dark theme|Toggle color theme/i }).click();
  const toggledTheme = await page.evaluate(() =>
    document.documentElement.getAttribute('data-theme'),
  );
  if (toggledTheme === initialTheme) {
    failures.push('Interaction: ThemeToggle did not change data-theme attribute');
  }

  // 3. Switch StudioBenchExplorer tab
  const vaultTab = page.getByRole('tab', { name: /Manage Cards \/ Personal Vault/i });
  await vaultTab.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => !document.querySelector('astro-island[component-url*="StudioBenchExplorer"]')?.hasAttribute('ssr'),
  );
  await vaultTab.click();
  await page.getByText(/PCI DSS boundaries/i).waitFor({ timeout: 4000 });

  await context.close();

  if (consoleErrors.length > 0) {
    failures.push(`Interaction check: console errors -> ${consoleErrors.join('; ')}`);
  }
  if (pageErrors.length > 0) {
    failures.push(`Interaction check: page errors -> ${pageErrors.join('; ')}`);
  }

  console.log('QA [interactions] TinkuLiveSpecimen + ThemeToggle + StudioBenchExplorer verified.');
}

async function run() {
  if (!existsSync(join(DIST_DIR, 'index.html'))) {
    console.error('dist/index.html missing. Run `npm run build` before `npm run qa:visual`.');
    process.exit(1);
  }

  mkdirSync(ARTIFACTS_DIR, { recursive: true });
  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  let browser;
  const failures = [];

  checkNoPersonalIdentityLeaks(failures);
  checkDubaiVisibility(failures);

  try {
    browser = await chromium.launch({ headless: true });

    for (const item of SCREENSHOT_MATRIX) {
      await auditRoute(browser, baseUrl, { ...item, screenshot: true }, failures);
    }

    const coveredRoutes = new Set(SCREENSHOT_MATRIX.map((i) => i.route));
    for (const route of ALL_ROUTES) {
      if (!coveredRoutes.has(route)) {
        await auditRoute(
          browser,
          baseUrl,
          {
            route,
            name: `route-${route.replace(/\//g, '_')}`,
            viewport: { width: 1440, height: 900 },
            dark: false,
            reducedMotion: 'no-preference',
            screenshot: false,
          },
          failures,
        );
      }
    }

    await runInteractionChecks(browser, baseUrl, failures);
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (failures.length > 0) {
    console.error('Visual QA failed:');
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }

  console.log(`Visual QA passed across all ${ALL_ROUTES.length} routes and zero-leak checks.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
