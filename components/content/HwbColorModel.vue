<script setup lang="ts">
const color = ref('hwb(0 0% 0%)');
// Created once on the server and reused from the Nuxt payload. A new
// Math.random() during client setup does not match the server markup.
const baseHue = useState('hwb-color-model-base-hue', () => Math.floor(Math.random() * 360));

function hueToRgb(hue: number) {
	const h = ((hue % 360) + 360) % 360;
	const f = (n: number) => {
		const k = (n + h / 30) % 12;
		return 0.5 - 0.5 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	return [f(0), f(8), f(4)] as const;
}

function hwbToRgb(hue: number, white: number, black: number) {
	const w = Math.min(100, Math.max(0, white)) / 100;
	const b = Math.min(100, Math.max(0, black)) / 100;
	if (w + b >= 1) {
		const gray = w / (w + b);
		return [gray, gray, gray] as const;
	}
	return hueToRgb(hue).map((channel) => channel * (1 - w - b) + w) as unknown as readonly [number, number, number];
}

function relativeLuminance([r, g, b]: readonly [number, number, number]) {
	const toLinear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
	return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(l1: number, l2: number) {
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return (lighter + 0.05) / (darker + 0.05);
}

function swatchLabelColor(white: number, black: number) {
	const luminance = relativeLuminance(hwbToRgb(baseHue.value, white, black));
	const blackContrast = contrastRatio(luminance, 0);
	const whiteContrast = contrastRatio(luminance, 1);
	return blackContrast >= whiteContrast ? '#000000' : '#ffffff';
}
</script>

<template>
	<section>
		<label for="hue"
			><h3>
				Update hue <code>{{ baseHue }}</code>
			</h3>
		</label>
		<input type="range" id="hue" name="hue" min="0" max="359" v-model="baseHue" />
		<h3>From pure huw to pure white – 10 steps</h3>
		<div class="color-line" id="white-shift">
			<div
				class="color-box"
				v-for="i in 11"
				:style="`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) calc(w + ` + (i - 1) * 10 + `) b);`"
			>
				<p :style="{ color: swatchLabelColor((i - 1) * 10, 0) }">{{ (i - 1) * 10 }}</p>
			</div>
		</div>
		<h3>From pure huw to pure black – 10 steps</h3>
		<div class="color-line" id="black-shift">
			<div
				class="color-box"
				v-for="i in 11"
				:style="
					`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) w calc(b + ` + (i - 1) * 10 + `) );`
				"
			>
				<p :style="{ color: swatchLabelColor(0, (i - 1) * 10) }">{{ (i - 1) * 10 }}</p>
			</div>
		</div>
		<!-- <h4>From pure white to pure huw to pure black – 10 steps</h4> -->
		<!-- <div class="color-line" id="both">
			<div class="color-line-flipped">
				<div
					class="color-box"
					v-for="i in 5"
					:style="`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) calc(w + ` + i * 20 + `) b);`"
				>
					<p>{{ i * 20 }}</p>
				</div>
			</div>

			<div class="color-box" :style="`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) w b);`">
				<p style="filter: invert(1)">0</p>
			</div>
			<div
				class="color-box"
				v-for="i in 5"
				:style="`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) w calc(b + ` + i * 20 + `) );`"
			>
				<p style="filter: invert(1)">{{ i * 20 }}</p>
			</div>
		</div> -->
	</section>
</template>

<style lang="scss" scoped>
section {
	--my-color: hwb(0deg 0% 0%);
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}
.color-line {
	display: grid;
	grid-template-columns: repeat(11, 1fr);
	gap: var(--space-3xs);
	@media (width <= $display-width-md) {
		grid-template-columns: repeat(6, 1fr);
	}
	@media (width <= $display-width-sm) {
		grid-template-columns: repeat(4, 1fr);
	}
	@media (width <= $display-width-xs) {
		grid-template-columns: repeat(3, 1fr);
	}
}
.color-line-flipped {
	grid-column: 1 / 6;
	grid-template-columns: subgrid;
	display: grid;
	direction: rtl;
}
.color-box {
	aspect-ratio: 1;
	border-radius: var(--space-3xs);
	background-color: v-bind(color);
	display: flex;
	justify-content: center;
	align-items: center;
}

p {
	font-size: var(--step--2);
	font-family: var(--font-hand);
	font-weight: 900;
	text-shadow: none;
}
h3 {
	margin-block-start: 0.75em;
	margin-block-end: 0.5em;
	font-size: var(--step-2);
}
</style>
