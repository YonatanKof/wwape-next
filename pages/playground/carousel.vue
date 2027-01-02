<script setup>
usePlaygroundPage(
	'Carousel',
	'Carousel variants used on the WWApe homepage: titles, aspect ratios, autoplay, and priority loading.',
);

const fields = ['title', 'cover_image', 'cover_image_thumbhash', 'cover_image_height', 'image_alt'];

const { data: design } = await useContentData('playground-carousel-design', () =>
	queryContent('design').only(fields).sort({ date: -1 }).limit(4).find(),
);
const { data: post } = await useContentData('playground-carousel-post', () =>
	queryContent('post').only(fields).sort({ date: -1 }).limit(4).find(),
);
const { data: work } = await useContentData('playground-carousel-work', () =>
	queryContent('work').only(fields).sort({ date: -1 }).find(),
);
</script>

<template>
	<PlaygroundShell
		title="Carousel"
		note="Each carousel is a card link, same as the homepage. Pagination dots keep their small look, with a 24px hit area. The frame keeps a reserved aspect ratio before and after hydration. Hover to pause autoplay and reveal the overlay label."
	>
		<div class="pg-grid">
			<PlaygroundSpecimen label="design: withTitle, priority, aspectRatio 9 / 10, duration 3333">
				<Carousel
					with-title
					priority
					link-to="/design"
					:content-data="design || []"
					:duration="3333"
					aspect-ratio="9 / 10"
					link-to-display-text="Check out the designs"
				/>
			</PlaygroundSpecimen>
			<PlaygroundSpecimen label="posts: withTitle, aspectRatio 4 / 3, duration 4444">
				<Carousel
					with-title
					link-to="/post"
					:content-data="post || []"
					:duration="4444"
					aspect-ratio="4 / 3"
					link-to-display-text="Read a few nice articles"
				/>
			</PlaygroundSpecimen>
			<PlaygroundSpecimen label="work: withTitle, aspectRatio 1.4 / 1, duration 5555">
				<Carousel
					with-title
					link-to="/work"
					:content-data="work || []"
					:duration="5555"
					aspect-ratio="1.4 / 1"
					link-to-display-text="Some cool case studies"
				/>
			</PlaygroundSpecimen>
			<PlaygroundSpecimen label="withTitle false, default aspectRatio 1">
				<Carousel
					link-to="/design"
					:content-data="design || []"
					link-to-display-text="Designs without titles"
				/>
			</PlaygroundSpecimen>
		</div>
	</PlaygroundShell>
</template>
