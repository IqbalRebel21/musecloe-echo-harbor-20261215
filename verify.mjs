// verify.mjs — prove every object family in ECHO HARBOR draws a
// genuinely different silhouette, not a recolor of another shape.
//
// The game itself renders each family alone on a transparent canvas
// (?silhouette=1) and FNV-hashes its alpha mask (see
// silhouetteHashes() in game/index.html). This script drives headless
// Chrome to that page, reads the hashes back, and fails if any two
// families share a silhouette or any family draws (almost) nothing.
//
// Usage: node verify.mjs [path-to-chrome]
// Chrome is found via $CHROME, the argument, or common install paths.

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  process.argv[2],
  process.env.CHROME,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  join(process.env.HOME ?? '', '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome'),
  '/opt/meta-chromium/chrome',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('verify: no Chrome/Chromium found; pass its path or set $CHROME');
  process.exit(2);
}

const url = 'file://' + join(here, 'game', 'index.html') + '?silhouette=1';
const dom = execFileSync(
  chrome,
  ['--headless=new', '--no-sandbox', '--disable-gpu', '--dump-dom', url],
  { encoding: 'utf8', timeout: 60000 },
);
const match = dom.match(/SILHOUETTES (\{[^<]*\})/);
if (!match) {
  console.error('verify: silhouette output not found in page');
  process.exit(1);
}
const hashes = JSON.parse(match[1]);
const families = Object.keys(hashes);
const byHash = new Map();
let failures = 0;
for (const fam of families) {
  const { hash, pixels } = hashes[fam];
  if (pixels < 200) {
    console.error(`FAIL ${fam}: only ${pixels} silhouette pixels`);
    failures++;
  }
  if (byHash.has(hash)) {
    console.error(`FAIL ${fam}: silhouette identical to ${byHash.get(hash)} (${hash})`);
    failures++;
  } else {
    byHash.set(hash, fam);
  }
}
console.log(
  `families=${families.length} unique-silhouettes=${byHash.size} ` +
    `min-pixels=${Math.min(...families.map((f) => hashes[f].pixels))}`,
);
if (failures > 0) {
  console.error(`verify: ${failures} failure(s)`);
  process.exit(1);
}
console.log('verify: all silhouettes distinct');
