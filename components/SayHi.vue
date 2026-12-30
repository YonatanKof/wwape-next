<script setup>
import VueTypewriterEffect from 'vue-typewriter-effect';

const greetings = [
	'Hello',
	'नमस्ते',
	'你好',
	'Hola',
	'Bonjour',
	'مرحبًا',
	'হ্যালো',
	'Привет',
	'Olá',
	'Halo',
	'ہیلو',
	'Hallo',
	'こんにちは',
	'Xin chào',
	'Merhaba',
	'你好',
	'שלום',
];
</script>

<template>
	<span class="say-hi">
		<span class="say-hi__slot">
			<span class="say-hi__sizer" aria-hidden="true">
				<span v-for="(greeting, index) in greetings" :key="`${greeting}-${index}`">{{ greeting }}|</span>
			</span>
			<vue-typewriter-effect :strings="greetings" />
		</span>
		<span class="say-hi__wave" aria-hidden="true">👋🏻</span>
	</span>
</template>

<style scoped>
.say-hi {
	display: inline-flex;
	align-items: center;
	gap: 0.35em;
	height: 1.5em;
	max-width: 100%;
	overflow: hidden;
	white-space: nowrap;
	vertical-align: bottom;
}
.say-hi__slot {
	display: inline-grid;
	align-items: center;
	justify-items: start;
	height: 1.5em;
}
.say-hi__sizer,
.say-hi__slot :deep(#typewriter) {
	grid-area: 1 / 1;
}
.say-hi__sizer {
	display: grid;
	visibility: hidden;
	pointer-events: none;
}
.say-hi__sizer span {
	grid-area: 1 / 1;
	white-space: nowrap;
}
.say-hi__slot :deep(#typewriter) {
	display: inline-flex !important;
	flex-wrap: nowrap;
	align-items: center;
	height: 1.5em;
	white-space: nowrap;
}
.say-hi__slot :deep(.Typewriter__wrapper),
.say-hi__slot :deep(.Typewriter__cursor) {
	display: inline !important;
	height: auto;
	margin: 0;
}
.say-hi__wave {
	flex: none;
	line-height: 1.5em;
}
</style>
