<script setup lang="ts">
import 'vue3-carousel/carousel.css';
import { Carousel, Slide, Pagination } from 'vue3-carousel';
import { lookupThumbhash } from '~/composables/useThumbhash';

const props = withDefaults(
	defineProps<{
		readonly contentData: Array<{
			title: string;
			cover_image: string;
			cover_image_thumbhash?: string;
			cover_image_height?: string;
			image_alt: string;
		}>;
		readonly duration: number;
		readonly linkTo: string;
		readonly linkToDisplayText: string;
		readonly isLink: boolean;
		readonly aspectRatio: string;
		readonly withTitle: boolean;
		readonly priority?: boolean;
	}>(),
	{
		duration: 2500,
		isLink: false,
		aspectRatio: '1',
		linkToDisplayText: 'Go the this page',
		withTitle: false,
		priority: false,
	}
);

const carouselConfig = {
	itemsToShow: 1,
	wrapAround: true,
	autoplay: props.duration,
	disableOnClick: true,
	pauseAutoplayOnHover: true,
};

function coverHash(item: { cover_image: string; cover_image_thumbhash?: string }) {
	return lookupThumbhash(item.cover_image)?.hash ?? item.cover_image_thumbhash;
}
</script>

<template>
	<div class="carousel-link" :style="{ '--carousel-ratio': props.aspectRatio }">
		<NuxtLink :to="linkTo" class="carousel-hit">
			<span class="carousel-hit-label">{{ props.linkToDisplayText }}</span>
		</NuxtLink>
		<p class="carousel-cta" aria-hidden="true">{{ props.linkToDisplayText }}</p>
		<Carousel v-bind="carouselConfig" :aria-label="props.linkToDisplayText">
			<Slide v-for="(item, index) in contentData" :key="index">
				<p v-if="withTitle" class="carousel-slide-title">{{ item.title }}</p>
				<SizedImage
					class="carousel-image"
					fill
					:eager="priority && index === 0"
					:src="item.cover_image"
					:alt="item.image_alt"
					:thumbhash="coverHash(item)"
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 55vw, 400px"
				/>
			</Slide>
			<template #addons>
				<Pagination />
			</template>
		</Carousel>
	</div>
</template>

<style lang="scss">
.carousel-link {
	display: block;
	width: 100%;
}
.carousel-link .carousel {
	width: 100%;
	aspect-ratio: var(--carousel-ratio, 1);
	height: auto;
}
.carousel {
	// vue3-carousel
	--vc-pgn-active-color: var(--color-sys-main);
	--vc-pgn-background-color: var(--color-sys-dim);
	--vc-pgn-border-radius: var(--border-radius-sm);
	--vc-pgn-height: calc(0.75 * var(--space-2xs));
	--vc-pgn-width: calc(0.75 * var(--space-2xs));
	--vc-pgn-gap: 0px;
	--vc-png-bottom: var(--space-3xs);
	--vc-pgn-hit: 24px;
	box-shadow: var(--shadow-lg-stronger);
	border-radius: var(--border-radius-sm);
	corner-shape: superellipse(2);
	overflow: hidden;
	button:not(.carousel__pagination-button) {
		box-shadow: unset;
		transform: unset;
	}
	ol,
	li {
		padding: unset;
		margin: unset;
	}
	&::after {
		content: '';
		position: absolute;
		inset: 0;
		background-color: var(--color-sys-none);
		transition: background-color ease-in-out 250ms;
		border-radius: var(--border-radius-sm);
		corner-shape: superellipse(2);
		pointer-events: none;
	}
}
.carousel-link:hover .carousel::after {
	background-color: var(--color-sys-slight);
}
.carousel .carousel__viewport,
.carousel .carousel__track,
.carousel .carousel__slide {
	height: 100%;
}
.carousel .carousel__slide {
	width: 100%;
	min-width: 100%;
}
.carousel .carousel-image.thumb-frame {
	width: 100%;
	height: 100%;
	aspect-ratio: auto;
}
.carousel .carousel-image .thumb-photo,
.carousel .carousel-image .thumb-placeholder {
	width: 100%;
	height: 100%;
	object-fit: cover;
}
.carousel .carousel__pagination,
.carousel .carousel__pagination-button {
	pointer-events: auto;
}
.carousel .carousel__pagination {
	z-index: 40;
	gap: 0;
}
.carousel .carousel__pagination-button,
.carousel .carousel__pagination-button:hover,
.carousel .carousel__pagination-button--active {
	position: relative;
	width: var(--vc-pgn-hit);
	height: var(--vc-pgn-hit);
	margin: 0;
	padding: 0;
	background-color: transparent;
	border-radius: var(--border-radius-sm);
	box-shadow: none;
	transform: none;
}
.carousel .carousel__pagination-button::before {
	content: '';
	position: absolute;
	inset-block-start: 50%;
	inset-inline-start: 50%;
	width: var(--vc-pgn-width);
	height: var(--vc-pgn-height);
	border-radius: var(--vc-pgn-border-radius);
	background-color: var(--vc-pgn-background-color);
	transform: translate(-50%, -50%);
}
.carousel .carousel__pagination-button--active::before,
.carousel .carousel__pagination-button:hover::before {
	background-color: var(--vc-pgn-active-color);
}
.carousel .carousel__pagination-button:focus-visible {
	outline: none;
	box-shadow: 0 0 0 var(--space-3xs) var(--color-focus-slight);
}
</style>
<style lang="scss" scoped>
img {
	border-radius: unset;
}
.carousel-link {
	@include focus();
	transition: transform ease-in-out 250ms;
	position: relative;
	.carousel-cta {
		position: absolute;
		inset: 0;
		inset-block-start: 47.5%;
		text-align: center;
		opacity: 0;
		z-index: 30;
		transition: opacity ease-in-out 250ms;
		color: var(--color-sys-invert-main);
		pointer-events: none;
		margin: unset;
		font-family: var(--font-hand);
		font-size: var(--step-1);
		font-variation-settings: 'INFM' 100, 'wght' 500, 'BNCE' 25, 'ital' 1;
		line-height: 1.125;
	}
	&:hover {
		transform: scale(1.025);
		.carousel-cta {
			opacity: 1;
		}
	}
}
.carousel-hit {
	@include link(none);
	@include focus();
	position: absolute;
	inset: 0;
	z-index: 25;
	border-radius: var(--border-radius-sm);
}
.carousel-hit-label {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
}
.carousel {
	pointer-events: none;
	position: relative;
	z-index: 26;
}
.carousel-slide-title {
	position: absolute;
	padding: var(--space-s);
	inset-inline: 0;
	inset-block-start: 0;
	margin: unset;
	color: var(--color-sys-invert-main);
	background-color: var(--color-sys-slight);
	font-family: var(--font-hand);
	font-size: var(--step-0);
	font-variation-settings: 'INFM' 100, 'wght' 500, 'BNCE' 25, 'ital' 1;
	line-height: 1.125;
}
</style>
