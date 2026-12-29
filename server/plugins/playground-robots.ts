export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('beforeResponse', (event) => {
		const pathname = (event.path || '').split('?')[0];
		if (pathname === '/playground' || pathname.startsWith('/playground/')) {
			setHeader(event, 'X-Robots-Tag', 'noindex, nofollow');
		}
	});
});
