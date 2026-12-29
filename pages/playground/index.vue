<script setup>
usePlaygroundPage(
	'Playground',
	'Component playground for WWApe. Isolated views of the site components, with noindex and no sitemap listing.',
);
</script>

<template>
	<PlaygroundShell
		title="Playground"
		note="Inspect WWApe components in the real Nuxt app. These pages are not in the header, footer, or sitemap."
	>
		<ul class="index-list">
			<li v-for="page in playgroundPages" :key="page.path">
				<NuxtLink :to="page.path">
					<strong>{{ page.title }}</strong>
					<span>{{ page.desc }}</span>
				</NuxtLink>
			</li>
		</ul>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.index-list {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
	gap: var(--space-s);
	margin: 0;
	padding: 0;
	list-style: none;
}

.index-list li {
	display: grid;
	margin: 0;
}

.index-list a {
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
	padding: var(--space-s);
	border: none;
	border-radius: var(--border-radius-sm);
	background-color: var(--color-sys-invert-highlight);
	box-shadow: inset 0 0 0 1px var(--color-sys-dis);
	color: inherit;
	font-family: inherit;
	font-variation-settings: unset;
	text-decoration: none;
}

.index-list a:hover {
	box-shadow: inset 0 0 0 1px var(--color-brand-slight);
	font-variation-settings: unset;
}

.index-list strong {
	font-family: var(--font-hand);
	font-size: var(--step-1);
	font-variation-settings: 'INFM' 100, 'wght' 500, 'BNCE' 25, 'ital' 1;
	color: var(--color-sys-main);
}

.index-list span {
	color: var(--color-sys-slight);
	font-size: var(--step--1);
	line-height: 1.4;
}
</style>
