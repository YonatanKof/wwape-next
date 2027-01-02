<script setup>
import { lookupThumbhash } from '~/composables/useThumbhash';
import { decodeThumbhashPlaceholder, thumbhashAverageColor } from '~/utils/thumbhash';

const PHOTO_FADE_MS = 280;

const props = defineProps({
	src: {
		type: String,
		required: true,
	},
	alt: {
		type: String,
		default: '',
	},
	thumbhash: {
		type: String,
		default: undefined,
	},
	sizes: {
		type: String,
		default: '100vw',
	},
	width: {
		type: [Number, String],
		default: undefined,
	},
	height: {
		type: [Number, String],
		default: undefined,
	},
	eager: {
		type: Boolean,
		default: false,
	},
	fill: {
		type: Boolean,
		default: false,
	},
});

defineOptions({ inheritAttrs: false });

const sized = useSizedImage(
	computed(() => props.src),
	computed(() => props.sizes),
);

const resolvedHash = computed(() => props.thumbhash ?? lookupThumbhash(props.src)?.hash);
const averageColor = computed(() => thumbhashAverageColor(resolvedHash.value));
const frameStyle = computed(() => {
	const width = sized.value.width || props.width;
	const height = sized.value.height || props.height;
	const style = {};
	// Fill mode is for parents that already reserve a box (homepage carousels).
	// Intrinsic ratios would otherwise fight that reserved geometry.
	if (!props.fill && width && height) style.aspectRatio = `${width} / ${height}`;
	if (!loaded.value && averageColor.value) style.backgroundColor = averageColor.value;
	return style;
});

const photo = ref(null);
const placeholderUrl = ref();
const enhanced = ref(false);
const loaded = ref(false);
const placeholderRetired = ref(false);
let retireTimer;

function retirePlaceholder(afterFade) {
	if (retireTimer) {
		clearTimeout(retireTimer);
		retireTimer = undefined;
	}
	if (!afterFade) {
		placeholderRetired.value = true;
		return;
	}
	retireTimer = setTimeout(() => {
		placeholderRetired.value = true;
		retireTimer = undefined;
	}, PHOTO_FADE_MS);
}

function markLoaded({ fade } = { fade: false }) {
	if (loaded.value) return;
	loaded.value = true;
	retirePlaceholder(fade);
}

function onPhotoLoad(event) {
	const current = event.target?.currentSrc || event.target?.src || '';
	if (!current || current.startsWith('data:image/gif')) return;
	// Lazy photos fade in over the placeholder. Keep it until that fade ends
	// so opaque images still crossfade the same way they do today.
	markLoaded({ fade: enhanced.value && !props.eager });
}

function syncLoadedFromPhoto() {
	const img = photo.value;
	if (!(img instanceof HTMLImageElement)) return false;
	if (img.complete && img.naturalWidth > 0) {
		markLoaded({ fade: false });
		return true;
	}
	return false;
}

onMounted(() => {
	enhanced.value = true;
	placeholderUrl.value = decodeThumbhashPlaceholder(resolvedHash.value);
	if (!syncLoadedFromPhoto()) {
		// Cached files can finish between the SSR paint and hydration, so the
		// load event may already have fired by the time this listener is ready.
		requestAnimationFrame(() => {
			syncLoadedFromPhoto();
		});
	}
});

onBeforeUnmount(() => {
	if (retireTimer) clearTimeout(retireTimer);
});

watch(resolvedHash, (hash) => {
	if (!import.meta.client || loaded.value) return;
	placeholderUrl.value = decodeThumbhashPlaceholder(hash);
});

if (props.eager) {
	useHead(() => ({
		link: [
			{
				rel: 'preload',
				as: 'image',
				href: sized.value.src,
				imagesrcset: sized.value.srcset,
				imagesizes: sized.value.sizes,
				fetchpriority: 'high',
			},
		],
	}));
}
</script>

<template>
	<span
		v-bind="$attrs"
		class="thumb-frame"
		:class="{ 'is-enhanced': enhanced, 'is-fill': fill, 'is-loaded': loaded }"
		:style="frameStyle"
		:data-thumbhash="resolvedHash"
	>
		<img
			v-if="placeholderUrl && !placeholderRetired"
			class="thumb-placeholder"
			:src="placeholderUrl"
			alt=""
			aria-hidden="true"
		/>
		<img
			ref="photo"
			class="thumb-photo"
			:class="{ 'is-loaded': loaded, 'is-eager': eager }"
			:src="sized.src"
			:srcset="sized.srcset"
			:sizes="sized.sizes"
			:width="sized.width || width"
			:height="sized.height || height"
			:alt="alt"
			:loading="eager ? 'eager' : 'lazy'"
			:fetchpriority="eager ? 'high' : undefined"
			decoding="async"
			@load="onPhotoLoad"
		/>
	</span>
</template>

<style scoped>
.thumb-frame {
	position: relative;
	display: block;
	width: 100%;
	overflow: hidden;
	background-color: var(--color-sys-dis, transparent);
}
.thumb-frame.is-loaded {
	background-color: transparent;
}
.thumb-placeholder,
.thumb-photo {
	display: block;
	width: 100%;
	height: auto;
}
.thumb-frame.is-fill {
	width: 100%;
	height: 100%;
}
.thumb-frame.is-fill .thumb-photo {
	width: 100%;
	height: 100%;
	object-fit: cover;
}
.thumb-placeholder {
	position: absolute;
	inset: 0;
	height: 100%;
	object-fit: cover;
	pointer-events: none;
}
.thumb-photo {
	position: relative;
	transition: opacity 280ms ease;
}
.thumb-frame.is-enhanced .thumb-photo:not(.is-eager):not(.is-loaded) {
	opacity: 0;
}
</style>
