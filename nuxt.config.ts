import { siteUrl } from './utils/site-url';

const siteOwnerNameHere = 'Yonatan Ben Knaan';
// Social images are still prefixed with this deploy URL. Page URLs use siteUrl.
const baseUrlHere = process.env.DEPLOY_PRIME_URL;
const SiteNameHere = 'WWApe';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/content',
		'@vueuse/nuxt',
		'@unlazy/nuxt',
		'nuxt-clarity-analytics',
		'@nuxt/image',
		`@nuxtjs/color-mode`,
		// Robots before sitemap so disallowed routes are left out of the sitemap.
		'@nuxtjs/robots',
		'@nuxtjs/sitemap',
	],
	// Production origin for sitemap, robots, and canonical URLs.
	site: {
		url: siteUrl,
		name: 'WWApe',
	},
	robots: {
		// pages/temp is unpublished, except the public CV at /temp/cv.
		allow: ['/temp/cv'],
		disallow: ['/temp'],
		metaTag: false,
		robotsEnabledValue: 'index, follow',
	},
	sitemap: {
		// Content paths match the public routes. documentDriven stays off.
		strictNuxtContentPaths: true,
		discoverImages: false,
		discoverVideos: false,
		// Prerendered into dist/. Skip the runtime cache so Netlify does not
		// route /sitemap.xml through a builder function.
		cacheMaxAgeSeconds: false,
		runtimeCacheStorage: false,
		sources: ['/api/sitemap-urls'],
	},
	nitro: {
		prerender: {
			routes: ['/robots.txt', '/sitemap.xml'],
		},
	},
	routeRules: {
		'/hunt/**': { redirect: '/work/**' },
	},
	content: {
		documentDriven: false,
		highlight: {
			langs: ['json', 'js', 'ts', 'html', 'css', 'scss', 'vue', 'shell', 'mdc', 'md', 'yaml'],
			// Theme used in all color schemes.
			// theme: 'github-light'
			// OR
			theme: {
				// Default theme (same as single string)
				default: 'light-plus',
				// Theme used if `html.dark`
				dark: 'dracula',
				// Theme used if `html.sepia`
				sepia: 'monokai',
			},
		},
		markdown: {
			toc: {
				depth: 3,
				searchDepth: 3,
			},
			anchorLinks: {
				depth: 6,
			},
		},
	},

	devtools: { enabled: true },
	css: [
		'~/assets/styles/style.scss',
		'vue-final-modal/style.css',
		'~/assets/styles/reset.scss',
		'~/assets/styles/tokens.scss',
		'~/assets/styles/utopia.scss',
		'~/assets/styles/table.scss',
		'~/assets/styles/typography.scss',
		'~/assets/styles/forms.scss',
	],
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: `
						@use '~/assets/styles/vars' as *;
						@use '~/assets/styles/mixins' as *;`,
				},
			},
		},
	},

	app: {
		head: {
			charset: 'utf-8',
			viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
		},
		pageTransition: {
			name: 'page',
			mode: 'out-in', // default
		},
		layoutTransition: {
			name: 'layout',
			mode: 'out-in', // default
		},
	},

	runtimeConfig: {
		// Private keys are only available on the server
		clarityId: process.env.MICROSOFT_CLARITY_ID,
		// Public keys that are exposed to the client
		public: {
			baseUrl: baseUrlHere,
			siteOwnerName: siteOwnerNameHere,
			siteName: SiteNameHere,
			missingImg: '/missing.svg',
		},
	},
	compatibilityDate: '2024-07-09',
});
