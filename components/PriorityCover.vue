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
	if (color) style.backgroundColor = color;
	return style;
});

const placeholderUrl = ref();
const loaded = ref(false);

onMounted(() => {
	placeholderUrl.value = decodeThumbhashPlaceholder(entry.value?.hash);
});

function onLoad() {
	loaded.value = true;
}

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
		:style="ratioStyle"
		:data-thumbhash="entry?.hash"
	>
		<img
			v-if="placeholderUrl"
			class="thumb-placeholder"
			:src="placeholderUrl"
			alt=""
			aria-hidden="true"
		/>
		<NuxtImg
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
