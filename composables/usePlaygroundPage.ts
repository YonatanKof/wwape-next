export const playgroundPages = [
	{
		path: '/playground/cards',
		title: 'Cards and lists',
		desc: 'ItemList, ArticleGrid, FlowChartItem, SeeMore, ShowContentPreview, and IntroText.',
	},
	{
		path: '/playground/carousel',
		title: 'Carousel',
		desc: 'Homepage carousels with titles, aspect ratios, autoplay, and priority loading.',
	},
	{
		path: '/playground/modals',
		title: 'Modals',
		desc: 'FlowChartModal, ModalMelio, and FullScreenModal, opened from the same triggers the site uses.',
	},
	{
		path: '/playground/images',
		title: 'Images',
		desc: 'LazyImg, SizedImage, PriorityCover, and BaseImage with real covers from the site.',
	},
	{
		path: '/playground/typography',
		title: 'Typography',
		desc: 'Headings, body, links, code, and the Recursive and Shantell Sans variable axes.',
	},
	{
		path: '/playground/color',
		title: 'Color tokens',
		desc: 'Live token swatches plus ColorTokenEdit, HwbColorModel, and HwbCircle.',
	},
	{
		path: '/playground/header',
		title: 'Header and nav',
		desc: 'AppHeader, AppFooter, the Kof logo, ColorModeSwitch, icons, and Chevron.',
	},
	{
		path: '/playground/toc',
		title: 'Table of content',
		desc: 'TableOfContent with headings from a real work page.',
	},
	{
		path: '/playground/feedback',
		title: 'Feedback and pagination',
		desc: 'ErrorMsg recovery actions and Pagination at the start, middle, and end of a list.',
	},
	{
		path: '/playground/content',
		title: 'Content demos',
		desc: 'Callout, PrettyLink, QuoteBig, GridBlock, IconExample, and VideoTag from posts.',
	},
	{
		path: '/playground/controls',
		title: 'Controls',
		desc: 'The plain button, icon-btn, and ColorModeSwitch already used across the site.',
	},
] as const;

export function usePlaygroundPage(title: string, desc: string) {
	const nuxtApp = useNuxtApp();
	nuxtApp.$pageMetaTags({
		metaTitle: 'Yonatan Ben Knaan | WWApe',
		metaTitleData: title,
		metaDesc: desc,
	});
	useSeoMeta({
		robots: 'noindex, nofollow',
	});
}
