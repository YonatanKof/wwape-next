// Keep the same MICROSOFT_CLARITY_ID gate as nuxt-clarity-analytics, but
// wait until after window load and idle before injecting the Clarity tag.
function deferredClarityScript(clarityId: string) {
	const id = JSON.stringify(clarityId);
	return `<script>(function(){function load(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${id});}function schedule(){if("requestIdleCallback" in window){requestIdleCallback(load,{timeout:3000});}else{setTimeout(load,1);}}if(document.readyState==="complete"){schedule();}else{window.addEventListener("load",schedule,{once:true});}})();</script>`;
}

export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('render:html', (html) => {
		const clarityId = process.env.MICROSOFT_CLARITY_ID;
		html.head = html.head.filter((chunk) => !chunk.includes('clarity.ms/tag/'));
		if (!clarityId) return;
		html.head.push(deferredClarityScript(clarityId));
	});
});
