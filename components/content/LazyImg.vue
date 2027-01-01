<script setup lang="ts">
import { withTrailingSlash, withLeadingSlash, joinURL } from 'ufo';
import { useRuntimeConfig, computed } from '#imports';
import { useModal } from 'vue-final-modal';
import { ensureVfm } from '~/composables/ensureVfm';
import Modal from '~/components/FullScreenModal.vue';
import { lookupThumbhash } from '~/composables/useThumbhash';

ensureVfm();

const props = defineProps({
	src: {
		type: String,
		default: undefined,
	},
	alt: {
		type: String,
		default: undefined,
	},
	width: {
		type: [String, Number],
		default: undefined,
	},
	height: {
		type: [String, Number],
		default: undefined,
	},
	thumbhash: {
		type: String,
		default: undefined,
	},
	desc: {
		type: String,
		default: undefined,
	},
	hideOnMobile: {
		type: String,
		default: undefined,
	},
});

const refinedSrc = computed(() => {
	if (props.src?.startsWith('/') && !props.src.startsWith('//')) {
		const _base = withLeadingSlash(withTrailingSlash(useRuntimeConfig().app.baseURL));
		if (_base !== '/' && !props.src.startsWith(_base)) {
			return joinURL(_base, props.src);
		}
	}
	return props.src;
});

const resolvedThumbhash = computed(() => props.thumbhash ?? lookupThumbhash(props.src)?.hash);

const { open, close } = useModal({
	component: Modal,
	attrs: {
		onClose() {
			close();
		},
	},
	slots: {
		default: `<img src="${refinedSrc.value}" alt="${props.alt}" />`,
	},
});
</script>
<template>
	<ModalsHost />
	<span class="lazy-img" @click="open" @keyup.enter="open">
		<SizedImage
			:thumbhash="resolvedThumbhash"
			:src="refinedSrc"
			:alt="alt"
			:width="width"
			:height="height"
			sizes="(max-width: 880px) 100vw, 880px"
		/>
		<em v-if="desc" v-html="desc"></em>
	</span>
</template>

<style lang="scss" scoped>
span {
	display: block;
	margin-block-start: var(--space-s);
	margin-block-end: var(--space-2xs);
	@media (width <= $display-width-xs) {
		display: v-bind(hideOnMobile);
	}
}
em {
	@include desc-text-under();
}
</style>
