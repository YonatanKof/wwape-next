<script setup>
import { lookupThumbhash } from '~/composables/useThumbhash';
import { decodeThumbhashPlaceholder, thumbhashAverageColor } from '~/utils/thumbhash';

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
	if (averageColor.value) style.backgroundColor = averageColor.value;
	return style;
});

const photo = ref(null);
const placeholderUrl = ref();
const enhanced = ref(false);
const loaded = ref(false);

function onPhotoLoad(event) {
	const current = event.target?.currentSrc || event.target?.src || '';
	if (!current || current.startsWith('data:image/gif')) return;
	loaded.value = true;
}

onMounted(() => {
	enhanced.value = true;
	placeholderUrl.value = decodeThumbhashPlaceholder(resolvedHash.value);
	if (photo.value?.complete && photo.value.naturalWidth > 0) loaded.value = true;
});

watch(resolvedHash, (hash) => {
	if (!import.meta.client) return;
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
		:class="{ 'is-enhanced': enhanced, 'is-fill': fill }"
		:style="frameStyle"
		:data-thumbhash="resolvedHash"
	>
		<img
			v-if="placeholderUrl"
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
