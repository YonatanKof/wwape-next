#!/usr/bin/env node
/**
 * Optional debug helper. `dev` and `build` generate ThumbHashes automatically.
 * Run with: npm run thumbhash
 */

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateThumbhashMap } from './thumbhash-map.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC_DIR = join(ROOT, 'public');
const OUTPUT_FILE = join(ROOT, 'assets/data/thumbhashes.json');

const result = await generateThumbhashMap(PUBLIC_DIR, { log: true });
writeFileSync(OUTPUT_FILE, JSON.stringify(result.map, null, 2));

console.log(`\nDone: ${result.added} hashed, ${result.reused} cached, ${result.failed} failed`);
console.log(`Total in map: ${result.total}`);
console.log(`Output: ${OUTPUT_FILE}`);
