/**
 * Build a ThumbHash map from raster images in public/.
 * Used by the Nuxt module during `dev` and `build`.
 */

import { readdirSync, statSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, extname, dirname } from 'node:path';
import sharp from 'sharp';
import { rgbaToThumbHash } from 'thumbhash';

export const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

export function findImages(dir) {
	const results = [];
	if (!existsSync(dir)) return results;
	for (const entry of readdirSync(dir)) {
		const fullPath = join(dir, entry);
		if (statSync(fullPath).isDirectory()) {
			results.push(...findImages(fullPath));
		} else if (IMAGE_EXTENSIONS.has(extname(entry).toLowerCase())) {
			results.push(fullPath);
		}
	}
	return results;
}

export async function hashImage(imagePath) {
	const meta = await sharp(imagePath).metadata();
	const width = meta.width ?? 0;
	const height = meta.height ?? 0;

	const { data, info } = await sharp(imagePath)
		.resize(100, 100, { fit: 'inside' })
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });

	const hashBytes = rgbaToThumbHash(info.width, info.height, data);
	const hash = Buffer.from(hashBytes).toString('base64');

	return { hash, width, height };
}

function readCache(cacheFile) {
	if (!cacheFile || !existsSync(cacheFile)) return {};
	try {
		return JSON.parse(readFileSync(cacheFile, 'utf-8'));
	} catch {
		return {};
	}
}

function writeCache(cacheFile, cache) {
	if (!cacheFile) return;
	mkdirSync(dirname(cacheFile), { recursive: true });
	writeFileSync(cacheFile, JSON.stringify(cache));
}

async function mapPool(items, limit, worker) {
	const results = new Array(items.length);
	let next = 0;
	async function run() {
		while (next < items.length) {
			const index = next++;
			results[index] = await worker(items[index], index);
		}
	}
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
	return results;
}

/**
 * @param {string} publicDir
 * @param {{ cacheFile?: string, concurrency?: number, log?: boolean }} [options]
 */
export async function generateThumbhashMap(publicDir, options = {}) {
	const { cacheFile, concurrency = 8, log = false } = options;
	const cache = readCache(cacheFile);
	const nextCache = {};
	const map = {};
	const images = findImages(publicDir);

	let added = 0;
	let reused = 0;
	let failed = 0;

	await mapPool(images, concurrency, async (imagePath) => {
		const key = '/' + relative(publicDir, imagePath).split('\\').join('/');
		const stat = statSync(imagePath);
		const cached = cache[key];
		if (cached?.hash && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
			map[key] = { hash: cached.hash, width: cached.width, height: cached.height };
			nextCache[key] = cached;
			reused++;
			return;
		}

		try {
			const entry = await hashImage(imagePath);
			map[key] = entry;
			nextCache[key] = { ...entry, mtimeMs: stat.mtimeMs, size: stat.size };
			added++;
			if (log) console.log(`  ✓ ${key}`);
		} catch (err) {
			failed++;
			if (log) console.error(`  ✗ ${key}: ${err.message}`);
		}
	});

	writeCache(cacheFile, nextCache);

	return { map, added, reused, failed, total: Object.keys(map).length };
}
