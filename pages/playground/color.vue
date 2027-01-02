<script setup>
usePlaygroundPage(
	'Color tokens',
	'WWApe color tokens and the content demos ColorTokenEdit, HwbColorModel, and HwbCircle.',
);

const tokenGroups = [
	{
		name: 'sys',
		tokens: ['main', 'slight', 'dim', 'dis', 'none'],
	},
	{
		name: 'sys-invert',
		tokens: ['highlight', 'main', 'slight', 'dim', 'dis', 'none'],
	},
	{
		name: 'brand',
		tokens: ['main', 'slight', 'dim', 'dis', 'hardly', 'none'],
	},
	{
		name: 'focus',
		tokens: ['main', 'slight', 'dim', 'dis', 'none'],
	},
];

const extraTokens = [
	'--color-caution-main',
	'--color-success-main',
	'--color-shadow',
	'--color-overlay',
];

const savedTokens = {
	'--color-sys-main': '',
	'--color-sys-invert-main': '',
	'--color-brand-main': '',
	'--color-focus-main': '',
};

function snapshotTokens() {
	if (!import.meta.client) return;
	const styles = getComputedStyle(document.documentElement);
	for (const key of Object.keys(savedTokens)) {
		savedTokens[key] = styles.getPropertyValue(key).trim();
	}
}

function restoreTokens() {
	if (!import.meta.client) return;
	for (const [key, value] of Object.entries(savedTokens)) {
		if (value) document.documentElement.style.setProperty(key, value);
		else document.documentElement.style.removeProperty(key);
	}
}

onMounted(() => {
	snapshotTokens();
	// ColorTokenEdit writes an empty value on mount. Restore the live tokens after that.
	nextTick(() => {
		restoreTokens();
		setTimeout(restoreTokens, 50);
	});
});

onBeforeUnmount(() => {
	restoreTokens();
});
</script>

<template>
	<PlaygroundShell
		title="Color tokens"
		note="Swatches read the live CSS variables. ColorTokenEdit writes those variables on the document, same as the design tokens post. Leaving this page restores the original values."
	>
		<PlaygroundSection title="Token swatches">
			<div class="pg-stack">
				<div v-for="group in tokenGroups" :key="group.name" class="token-group">
					<h3>--color-{{ group.name }}-*</h3>
					<div class="swatches">
						<figure v-for="token in group.tokens" :key="token">
							<div class="swatch" :style="{ backgroundColor: `var(--color-${group.name}-${token})` }" />
							<figcaption>--color-{{ group.name }}-{{ token }}</figcaption>
						</figure>
					</div>
				</div>
				<div class="swatches">
					<figure v-for="token in extraTokens" :key="token">
						<div class="swatch" :style="{ backgroundColor: `var(${token})` }" />
						<figcaption>{{ token }}</figcaption>
					</figure>
				</div>
			</div>
		</PlaygroundSection>

		<PlaygroundSection
			title="ColorTokenEdit"
			note="Same editors as the design tokens post. Picking a color updates --color-*-main and the mixed variants."
		>
			<div class="pg-grid">
				<PlaygroundSpecimen label='colorName default "sys"'>
					<ClientOnly>
						<ColorTokenEdit />
					</ClientOnly>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label='colorName "brand"'>
					<ClientOnly>
						<ColorTokenEdit color-name="brand" />
					</ClientOnly>
				</PlaygroundSpecimen>
			</div>
			<button type="button" @click="restoreTokens">Restore original tokens</button>
		</PlaygroundSection>

		<PlaygroundSection title="HwbColorModel" note="From the HWB colors post. The hue slider starts from a value stored in Nuxt state so SSR and the client match. Swatch numbers use black or white from each swatch's lightness.">
			<HwbColorModel />
		</PlaygroundSection>

		<PlaygroundSection title="HwbCircle" note="Present in content components. The HWB post currently uses a static diagram instead. Labels use dark or light text so they stay readable on the wheel.">
			<div class="wheel-frame">
				<HwbCircle />
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.token-group h3 {
	margin: 0 0 var(--space-2xs);
	font-size: var(--step-1);
}

.swatches {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
	gap: var(--space-xs);
}

.swatches figure {
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
}

.swatch {
	aspect-ratio: 1.6;
	border-radius: var(--border-radius-xs);
	box-shadow: inset 0 0 0 1px var(--color-sys-dis);
}

.swatches figcaption {
	font-family: var(--font-mono);
	font-size: var(--step--2);
	color: var(--color-sys-slight);
	word-break: break-all;
}

.wheel-frame {
	max-width: 28rem;
}
</style>
