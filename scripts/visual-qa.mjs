import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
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

  try {
    browser = await chromium.launch({ headless: true });

    const checks = [
      { name: 'desktop-light', viewport: { width: 1440, height: 900 }, dark: false, reducedMotion: 'no-preference' },
      { name: 'desktop-dark', viewport: { width: 1440, height: 900 }, dark: true, reducedMotion: 'no-preference' },
      { name: 'mobile-light', viewport: { width: 375, height: 812 }, dark: false, reducedMotion: 'reduce' },
    ];

    for (const check of checks) {
      const context = await browser.newContext({
        viewport: check.viewport,
        reducedMotion: check.reducedMotion,
      });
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
      if (check.dark) {
        await page.evaluate(() => {
          document.documentElement.setAttribute('data-theme', 'dark');
        });
      }
      await page.evaluate(() => document.fonts.ready);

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

      const screenshotPath = join(ARTIFACTS_DIR, `home-${check.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await context.close();

      if (consoleErrors.length > 0) {
        failures.push(`${check.name}: console errors -> ${consoleErrors.join('; ')}`);
      }
      if (pageErrors.length > 0) {
        failures.push(`${check.name}: page errors -> ${pageErrors.join('; ')}`);
      }
      if (metrics.brokenImages > 0) {
        failures.push(`${check.name}: ${metrics.brokenImages} broken <img> elements`);
      }
      if (metrics.overflow) {
        failures.push(
          `${check.name}: horizontal overflow (${metrics.scrollWidth}px > ${metrics.innerWidth}px)`,
        );
      }

      console.log(
        `QA [${check.name}] title="${metrics.title}" overflow=${metrics.overflow} brokenImages=${metrics.brokenImages} screenshot=.qa-artifacts/home-${check.name}.png`,
      );
    }
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (failures.length > 0) {
    console.error('Visual QA failed:');
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }

  console.log('Visual QA passed across all checks.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
