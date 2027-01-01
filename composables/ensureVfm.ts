import { createVfm } from 'vue-final-modal';
import 'vue-final-modal/style.css';

// Install vue-final-modal on the current Vue app the first time a modal
// component actually needs it. Guard on $vfm so SSR requests stay isolated.
export function ensureVfm() {
	const nuxtApp = useNuxtApp();
	if (nuxtApp.vueApp.config.globalProperties.$vfm) return;
	nuxtApp.vueApp.use(createVfm());
}
