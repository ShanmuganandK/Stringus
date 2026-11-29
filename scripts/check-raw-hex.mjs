import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = join(ROOT, 'src');
const ALLOWED_FILES = new Set(['src/styles/tokens.css']);
const SCAN_EXTENSIONS = new Set(['.css', '.astro', '.ts', '.tsx', '.js', '.jsx']);
const HEX_COLOR_RE = /#[0-9a-fA-F]{3,8}\b/g;

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(fullPath));
    } else if (entry.isFile()) {
      const ext = entry.name.slice(entry.name.lastIndexOf('.'));
      if (SCAN_EXTENSIONS.has(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

const violations = [];

for (const file of walk(SRC_DIR)) {
  const relPath = relative(ROOT, file).replace(/\\/g, '/');
  if (ALLOWED_FILES.has(relPath)) continue;

  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    // Strip anchor hrefs and SVG url(#...) references so fragment IDs don't false-positive.
    const sanitized = line
      .replace(/href\s*=\s*["'][^"']*["']/g, '')
      .replace(/url\(#[^)]+\)/g, '');

    const matches = sanitized.match(HEX_COLOR_RE);
    if (matches) {
      for (const hex of matches) {
        if ([4, 5, 7, 9].includes(hex.length)) {
          violations.push(`${relPath}:${idx + 1} -> ${hex}`);
        }
      }
    }
  });
}

if (violations.length > 0) {
  console.error('Raw hex color literals found outside src/styles/tokens.css:');
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log('lint:hex passed (0 raw hex color literals outside src/styles/tokens.css)');
