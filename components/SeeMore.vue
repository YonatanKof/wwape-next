<script setup>
defineProps({
	prev: {
		type: Object,
		required: true,
	},
	next: {
		type: Object,
		required: true,
	},
});
</script>

<template>
	<section>
		<h2 id="title">See More</h2>
		<hr />
		<nav class="more">
			<nuxt-link class="item" v-if="prev" :to="prev?._path">
				<p class="item-content"><span>back</span> {{ prev.title }}</p>
				<img :src="prev?.social_image" :alt="prev?.image_alt" />
			</nuxt-link>
			<nuxt-link v-else class="item">
				<p class="item-content">No previous items</p>
				<img src="/no-prev-next.webp" alt="An image for no previous items" />
			</nuxt-link>
			<nuxt-link class="item" v-if="next" :to="next?._path">
				<p class="item-content"><span>next</span> {{ next.title }}</p>
				<img :src="next?.social_image" :alt="next?.image_alt" />
			</nuxt-link>
			<nuxt-link v-else class="item">
				<p class="item-content">No next items</p>
				<img src="/no-prev-next.webp" alt="An image for no next items" />
			</nuxt-link>
		</nav>
	</section>
</template>

<style lang="scss" scoped>
.more {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: var(--space-s);
}
.item {
	@include content-item();
}
img {
	border-radius: unset;
}
.item-content {
	margin: var(--space-s);
	display: block;
	font-family: var(--font-hand);
	font-size: var(--step-0);
	font-variation-settings: 'INFM' 100, 'wght' 500, 'BNCE' 25, 'ital' 1;
	line-height: 1.125;
}
hr {
	margin-block-end: var(--space-s);
}
#title {
	margin-block-start: var(--space-s);
}
a {
	@include link(none);
	@include focus();
	inset: 0;
	display: block;
	text-decoration: none;
}
span {
	color: var(--color-brand-main);
	font-variation-settings: 'wght' 300, 'ital' 1, 'INFM' 100;
	position: absolute;
	inset-inline-start: var(--space-2xs);
	inset-block-start: var(--space-3xs);
	transform: rotateZ(-6deg) scale(0.9);
}
</style>
