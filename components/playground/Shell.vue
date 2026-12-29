<script setup lang="ts">
defineProps<{
	title: string;
	note?: string;
}>();

const route = useRoute();
</script>

<template>
	<main class="playground">
		<header class="intro">
			<p class="crumb">
				<NuxtLink to="/playground">Playground</NuxtLink>
			</p>
			<h1>{{ title }}</h1>
			<p v-if="note" class="note">{{ note }}</p>
			<nav class="jump" aria-label="Playground pages">
				<NuxtLink
					v-for="page in playgroundPages"
					:key="page.path"
					:to="page.path"
					:aria-current="route.path === page.path ? 'page' : undefined"
				>
					{{ page.title }}
				</NuxtLink>
			</nav>
		</header>
		<slot />
	</main>
</template>

<style scoped lang="scss">
.playground {
	display: flex;
	flex-direction: column;
	gap: var(--space-l);
	padding-block: var(--space-s) var(--space-3xl);
}

.intro {
	display: flex;
	flex-direction: column;
	gap: var(--space-xs);
}

.crumb {
	margin: 0;
	font-size: var(--step--1);
}

h1 {
	margin: 0;
	font-size: var(--step-4);
}

.note {
	max-width: 62ch;
	margin: 0;
	color: var(--color-sys-slight);
	font-size: var(--step--1);
}

.jump {
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-2xs) var(--space-xs);
}

.jump a {
	font-size: var(--step--1);
}

.jump a[aria-current='page'] {
	border-color: var(--color-brand-dim);
	font-variation-settings: 'slnt' -15, 'wght' 725, 'CRSV' 0;
}

:slotted(section),
.playground :deep(section.pg-section) {
	display: flex;
	flex-direction: column;
	gap: var(--space-xs);
}

.playground :deep(.pg-grid) {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
	gap: var(--space-s);
}

.playground :deep(.pg-row) {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: var(--space-xs);
}

.playground :deep(.pg-stack) {
	display: flex;
	flex-direction: column;
	gap: var(--space-s);
}

.playground :deep(.pg-frame) {
	padding: var(--space-s);
	border-radius: var(--border-radius-sm);
	background-color: var(--color-sys-invert-highlight);
	box-shadow: inset 0 0 0 1px var(--color-sys-dis);
	overflow: auto;
}

.playground :deep(.pg-frame-clip) {
	max-height: 28rem;
	overflow: auto;
}

@media (width <= $display-width-2xs) {
	h1 {
		font-size: var(--step-3);
	}
}
</style>
