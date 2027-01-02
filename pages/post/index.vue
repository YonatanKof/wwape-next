<script setup>
const nuxtApp = useNuxtApp();
nuxtApp.$pageMetaTags({
	metaTitle: 'Posts on whatnot by Yonatan Ben Knaan | WWApe',
	metaDesc: 'Browse a collection of personal design projects and illustrations that explore creativity in everyday life. Simple, expressive, and visually engaging pieces that reflect a unique artistic style',
	metaImg: '/images/posts-social.jpg',
	metaImgAlt: 'Social cover for this site posts page',
});
const { data } = await useContentData('post-list', () => {
	return queryContent('post').sort({ date: -1 }).where({}).find();
});
</script>
<template>
	<main>
		<IntroText title="Posts" text="Nobody reads, yet I write stories and insights when I get the chance – design tips, personal projects, dev stuff, and whatnot"/>
		<ItemList :design-data="data" />
	</main>
</template>
