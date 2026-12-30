import { defineNuxtModule, addTemplate, addTypeTemplate, updateTemplates } from '@nuxt/kit';
import { join } from 'node:path';
import { generateThumbhashMap, IMAGE_EXTENSIONS } from '../scripts/thumbhash-map.mjs';

export default defineNuxtModule({
	meta: {
		name: 'thumbhash',
	},
	async setup(_options, nuxt) {
		const publicDir = join(nuxt.options.rootDir, 'public');
		const cacheFile = join(nuxt.options.rootDir, '.cache/thumbhash-cache.json');
		let map = {};

		async function refresh() {
			const result = await generateThumbhashMap(publicDir, { cacheFile });
			map = result.map;
			console.info(
				`[thumbhash] ${result.total} images (${result.added} hashed, ${result.reused} cached, ${result.failed} failed)`,
			);
			return result;
		}

		await refresh();

		const template = addTemplate({
			filename: 'thumbhashes.mjs',
			getContents: () => `export default ${JSON.stringify(map)}`,
		});

		addTypeTemplate({
			filename: 'types/thumbhashes.d.ts',
			getContents: () => `declare module '#thumbhashes' {
	const map: Record<string, { hash: string; width: number; height: number }>
	export default map
}
`,
		});

		nuxt.options.alias['#thumbhashes'] = template.dst;
		nuxt.options.nitro.alias = nuxt.options.nitro.alias || {};
		nuxt.options.nitro.alias['#thumbhashes'] = template.dst;

		let timer;
		nuxt.hook('builder:watch', async (_event, relativePath) => {
			const normalized = relativePath.replace(/\\/g, '/');
			if (!normalized.startsWith('public/')) return;
			const ext = normalized.slice(normalized.lastIndexOf('.')).toLowerCase();
			if (!IMAGE_EXTENSIONS.has(ext) && !normalized.endsWith('/')) return;
			clearTimeout(timer);
			timer = setTimeout(async () => {
				await refresh();
				await updateTemplates({
					filter: (item) => item.filename === 'thumbhashes.mjs',
				});
			}, 150);
		});
	},
});
