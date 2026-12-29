<script setup lang="ts">
defineProps<{
	title: string;
	note?: string;
}>();
</script>

<template>
	<section class="pg-section">
		<h2>{{ title }}</h2>
		<p v-if="note" class="note">{{ note }}</p>
		<slot />
	</section>
</template>

<style scoped lang="scss">
.pg-section {
	display: flex;
	flex-direction: column;
	gap: var(--space-xs);
}

h2 {
	margin: 0;
	font-size: var(--step-2);
}

.note {
	max-width: 62ch;
	margin: 0;
	color: var(--color-sys-slight);
	font-size: var(--step--1);
}
</style>
