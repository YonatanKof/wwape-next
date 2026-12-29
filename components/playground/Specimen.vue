<script setup lang="ts">
defineProps<{
	label: string;
	wide?: boolean;
}>();
</script>

<template>
	<figure class="specimen" :class="{ wide }">
		<figcaption>{{ label }}</figcaption>
		<div class="stage">
			<slot />
		</div>
	</figure>
</template>

<style scoped lang="scss">
.specimen {
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
	margin: 0;
	min-width: 0;
}

.specimen.wide {
	grid-column: 1 / -1;
}

figcaption {
	font-family: var(--font-mono);
	font-size: var(--step--2);
	color: var(--color-sys-slight);
	font-variation-settings: 'slnt' 0, 'wght' 450, 'CRSV' 0;
}

.stage {
	min-width: 0;
}
</style>
