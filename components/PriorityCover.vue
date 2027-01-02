<script setup>
import { lookupThumbhash } from '~/composables/useThumbhash';
import { decodeThumbhashPlaceholder, thumbhashAverageColor } from '~/utils/thumbhash';

// SVG covers are not in the thumbhash map. Their viewBoxes reserve the box.
const svgCovers = {
	'/posts/shortcuts-on-macos/shortcuts-for-macos.svg': [640, 400],
	'/posts/simple-icon-system/simple-icon-system.svg': [240, 160],
};

const props = defineProps({
	src: {
		type: String,
		required: true,
	},
	alt: {
		type: String,
		default: '',
	},
	sizes: {
		type: String,
		default: '100vw',
	},
});

defineOptions({ inheritAttrs: false });

const isSvg = computed(() => props.src.split('?')[0].toLowerCase().endsWith('.svg'));
const entry = computed(() => lookupThumbhash(props.src));

const box = computed(() => {
	const svg = svgCovers[props.src];
	const width = entry.value?.width ?? svg?.[0];
	const height = entry.value?.height ?? svg?.[1];
	return { width, height };
});

const ratioStyle = computed(() => {
	const style = {};
	if (box.value.width && box.value.height) {
		style.aspectRatio = `${box.value.width} / ${box.value.height}`;
	}
	const color = thumbhashAverageColor(entry.value?.hash);
	if (!loaded.value && color) style.backgroundColor = color;
	return style;
});

const photo = ref(null);
const placeholderUrl = ref();
const loaded = ref(false);

function photoElement() {
	const value = photo.value;
	if (!value) return null;
	if (value instanceof HTMLImageElement) return value;
	const root = value.$el;
	if (root instanceof HTMLImageElement) return root;
	return root?.querySelector?.('img') ?? null;
}

function markLoaded() {
	loaded.value = true;
}

function onLoad() {
	markLoaded();
}

function syncLoadedFromPhoto() {
	const img = photoElement();
	if (img?.complete && img.naturalWidth > 0) {
		markLoaded();
		return true;
	}
	return false;
}

onMounted(() => {
	placeholderUrl.value = decodeThumbhashPlaceholder(entry.value?.hash);
	if (!syncLoadedFromPhoto()) {
		requestAnimationFrame(() => {
			syncLoadedFromPhoto();
		});
	}
});

if (isSvg.value) {
	useHead({
		link: [
			{
				rel: 'preload',
				as: 'image',
				href: props.src,
				fetchpriority: 'high',
			},
		],
	});
}
</script>

<template>
	<img
		v-if="isSvg"
		v-bind="$attrs"
		:src="src"
		:alt="alt"
		:width="box.width"
		:height="box.height"
		:style="ratioStyle"
		loading="eager"
		fetchpriority="high"
		decoding="async"
	/>
	<span
		v-else
		v-bind="$attrs"
		class="thumb-frame"
		:class="{ 'is-loaded': loaded }"
		:style="ratioStyle"
		:data-thumbhash="entry?.hash"
	>
		<img
			v-if="placeholderUrl && !loaded"
			class="thumb-placeholder"
			:src="placeholderUrl"
			alt=""
			aria-hidden="true"
		/>
		<NuxtImg
			ref="photo"
			class="thumb-photo"
			:class="{ 'is-loaded': loaded }"
			:src="src"
			:alt="alt"
			:width="box.width"
			:height="box.height"
			:sizes="sizes"
			format="webp"
			quality="80"
			loading="eager"
			fetchpriority="high"
			decoding="async"
			:preload="{ fetchPriority: 'high' }"
			@load="onLoad"
		/>
	</span>
</template>

<style scoped>
.thumb-frame {
	position: relative;
	display: block;
	width: 100%;
	overflow: hidden;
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
.thumb-placeholder {
	position: absolute;
	inset: 0;
	height: 100%;
	object-fit: cover;
	pointer-events: none;
}
.thumb-photo {
	position: relative;
}
</style>
