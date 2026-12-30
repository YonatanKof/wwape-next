<script setup>
import symbolData from '~/assets/data/FlowchartSymbols.json';

usePlaygroundPage(
	'Cards and lists',
	'Card and list components from WWApe: ItemList, ArticleGrid, FlowChartItem, SeeMore, and IntroText.',
);

const { data: posts } = await useContentData('playground-cards-posts', () =>
	queryContent('post')
		.only(['_path', 'title', 'date', 'description', 'cover_image', 'image_alt', 'social_image'])
		.sort({ date: -1 })
		.limit(4)
		.find(),
);

const { data: designs } = await useContentData('playground-cards-designs', () =>
	queryContent('design')
		.only(['_path', 'title', 'date', 'description', 'cover_image', 'image_alt'])
		.sort({ date: -1 })
		.limit(4)
		.find(),
);

const { data: work } = await useContentData('playground-cards-work', () =>
	queryContent('work')
		.only(['_path', 'title', 'date', 'description', 'cover_image', 'image_alt', 'social_image'])
		.sort({ date: -1 })
		.find(),
);

const { data: surround } = await useContentData('playground-cards-surround', () =>
	queryContent('/post')
		.only(['_path', 'title', 'social_image', 'image_alt'])
		.sort({ date: -1 })
		.findSurround('/post/design-tokens'),
);

const [prevPost, nextPost] = surround.value ?? [null, null];
const flowchartSample = symbolData.slice(0, 4);
</script>

<template>
	<PlaygroundShell
		title="Cards and lists"
		note="Sample data comes from published posts, designs, work, and the flowchart symbol list. No extra content files were added."
	>
		<PlaygroundSection title="IntroText" note="Used at the top of listing pages.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="title + text">
					<IntroText title="Posts" text="Nobody reads, yet I write stories and insights when I get the chance." />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="title + text + text2">
					<IntroText
						title="UX, product design & brand"
						text="Crafting digital products, design systems and brands."
						text2="See it in action"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="isOn: true" wide>
					<IntroText
						:is-on="true"
						title="World Wide Ape"
						text="The homepage greeting, including the typewriter line. The wave emoji sits next to the typed text and moves with it. The greeting line keeps a fixed height so the rest of the page does not shift."
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="ItemList" note="Masonry cards used on Designs, Posts, and Work.">
			<div class="pg-stack">
				<PlaygroundSpecimen label="posts: showDate, showDesc, default titleSize" wide>
					<ItemList :design-data="posts || []" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="designs: showDesc false" wide>
					<ItemList :design-data="designs || []" :show-desc="false" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="work: showDate false, titleSize var(--step-1)" wide>
					<ItemList title-size="var(--step-1)" :design-data="work || []" :show-date="false" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="empty array: masonry renders no cards. The message prop is unused in the component." wide>
					<ItemList :design-data="[]" />
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="FlowChartItem" note="ItemList renders these when an item has no _path. Click a card to open the modal.">
			<PlaygroundSpecimen label="flowchart symbols, masonryMaxColumns 4" wide>
				<ItemList :design-data="flowchartSample" :masonry-max-columns="4" />
			</PlaygroundSpecimen>
		</PlaygroundSection>

		<PlaygroundSection title="ArticleGrid" note="Used on the Pepperi design-system work page. The button wraps a NuxtLink, matching the live component.">
			<PlaygroundSpecimen label="title, btnText, linkTo, imgSrc, default slot" wide>
				<ArticleGrid
					title="Pepperi DS, Storybook"
					btn-text="Visit Storybook"
					link-to="https://pds.yonatankof.com/?path=/docs/pepperi-design-system--page"
					img-src="/work/pepperi-design-system/DesignSystem-1.webm"
				>
					<p>
						Used by the Product and Dev teams to improve velocity. This library showcases the atomic and molecular
						elements of Pepperi DS.
					</p>
				</ArticleGrid>
			</PlaygroundSpecimen>
		</PlaygroundSection>

		<PlaygroundSection title="SeeMore" note="Previous and next cards from a post, plus the empty fallbacks.">
			<div class="pg-stack">
				<PlaygroundSpecimen label="prev and next from /post/design-tokens" wide>
					<SeeMore :prev="prevPost" :next="nextPost" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="prev and next missing" wide>
					<SeeMore :prev="null" :next="null" />
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="ShowContentPreview" note="Present in the repo, unused on current public pages.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="isLink false: social images">
					<ShowContentPreview
						sec-title="Posts"
						link-to="/post"
						:is-link="false"
						:content-data="posts || []"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="isLink true: titles and descriptions">
					<ShowContentPreview
						sec-title="Work"
						link-to="/work"
						:is-link="true"
						:content-data="work || []"
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>
