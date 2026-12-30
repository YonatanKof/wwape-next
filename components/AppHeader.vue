<script setup lang="ts">
const config = useRuntimeConfig();
import { useWebHaptics } from 'web-haptics/vue';
const { trigger } = useWebHaptics();
const haptic = () => trigger([{ duration: 50 }], { intensity: 1 });

defineProps({
	isSimple: {
		type: Boolean,
		default: false,
	},
});
</script>
<template>
	<header>
		<nuxt-link @click="haptic" class="home-link" :to="{ name: 'index' }" title="Go to Homepage" aria-label="Go to Homepage">
			<ScriptKofLogo class="kof-logo" />
		</nuxt-link>
		<div>
			<nav v-show="isSimple">
				<nuxt-link @click="haptic"  :to="{ name: 'index' }">Visit WWape</nuxt-link>
			</nav>
			<nav v-show="!isSimple">
				<nuxt-link @click="haptic"  :to="{ name: 'index' }" :aria-label="`Go to ${config.public.siteName} home page`">WWApe</nuxt-link>
				<nuxt-link @click="haptic"  :to="{ name: 'design' }" aria-label="Go to design page">Designs</nuxt-link>
				<nuxt-link @click="haptic"  :to="{ name: 'post' }" aria-label="Go to Post page">Posts</nuxt-link>
				<nuxt-link @click="haptic"  :to="{ name: 'work' }">Work</nuxt-link>
			</nav>
			<!-- <ColorModeSwitch /> -->
		</div>
	</header>
</template>
<style lang="scss" scoped>
.home-link {
	border: none;
}

.kof-logo {
	width: var(--space-2xl);
	height: var(--space-2xl);
	margin-inline-end: var(--space-2xs);
	transition:
		filter 0.35s ease-in-out,
		transform 0.25s ease-in-out;
	filter: drop-shadow(0.075em 0.075em 0.2em var(--color-black-dim));

	&:hover {
		transform: scale(1.05) rotate(0.01turn) translate(0.1em, 0.1em);
		filter: drop-shadow(0.05em 0.05em 0.25em var(--color-black-dim));
	}
}

i {
	@include flex-center();
}

header {
	height: var(--header-height);
	min-height: var(--header-height);
	@include flex-center;
}
nav a {
	line-height: 1.25;
}

#last-name {
	white-space: nowrap;
}

#header-start {
	display: flex;
	align-items: center;
}

div,
nav {
	@include flex-center;
	gap: var(--space-xs);
}

@media (width <=$display-width-2xs) {
	a {
		font-size: var(--step--2);
	}
	header {
		flex-direction: column;
		align-items: start;
		gap: var(--space-xs);
		padding-block: var(--space-xs) var(--space-s);
		height: unset;
		min-height: calc(var(--space-2xl) + var(--space-xs) + 1.25em + var(--space-xs) + var(--space-s));
	}

	div {
		width: 100%;
	}
}

@media print {
	header {
		display: none !important;
	}
}
</style>
