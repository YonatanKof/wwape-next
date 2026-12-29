<script setup>
usePlaygroundPage(
	'Table of content',
	'TableOfContent with headings queried from the Pepperi Page Builder work page.',
);

const { data } = await useContentData('playground-toc', () =>
	queryContent('/work/pepperi-page-builder').findOne(),
);

const show = ref(false);

function confirm() {
	show.value = false;
}

const sampleToc = {
	links: [
		{
			id: 'playground-overview',
			text: 'Playground overview',
			children: [
				{ id: 'playground-overview-pages', text: 'Pages' },
				{ id: 'playground-overview-meta', text: 'Meta' },
			],
		},
		{ id: 'playground-sample', text: 'Sample heading' },
	],
};
</script>

<template>
	<PlaygroundShell
		title="Table of content"
		note="The work page opens this panel with a fixed button. Hide table of content closes it. Overlay click is off, matching the live component."
	>
		<PlaygroundSection title="Live headings" note="tocData comes from the Pepperi Page Builder document.">
			<div class="pg-row">
				<button type="button" @click="show = true">Table of content</button>
			</div>
			<TableOfContent v-model="show" :toc-data="data?.body?.toc" @confirm="confirm" />
			<div class="content-renderer">
				<h2 id="playground-overview">Playground overview</h2>
				<p>These headings are only here so the sample links have somewhere to land if a live id is missing.</p>
				<h3 id="playground-overview-pages">Pages</h3>
				<h3 id="playground-overview-meta">Meta</h3>
				<h2 id="playground-sample">Sample heading</h2>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="Sample tocData" note="A small hand-built tree, useful when you want to inspect nesting without loading a document.">
			<p class="note">Open the live panel above. This specimen shows the same shape of data the component expects.</p>
			<pre><code>{{ JSON.stringify(sampleToc, null, 2) }}</code></pre>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.note {
	margin: 0;
	color: var(--color-sys-slight);
	font-size: var(--step--1);
}
</style>
