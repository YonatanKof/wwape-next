<script setup lang="ts">
const color = ref('hwb(0 0% 0%)');
// Created once on the server and reused from the Nuxt payload. A new
// Math.random() during client setup does not match the server markup.
const baseHue = useState('hwb-color-model-base-hue', () => Math.floor(Math.random() * 360));
const hueTrack =
	'linear-gradient(to right, hwb(0 0% 0%), hwb(60 0% 0%), hwb(120 0% 0%), hwb(180 0% 0%), hwb(240 0% 0%), hwb(300 0% 0%), hwb(360 0% 0%))';
</script>

<template>
	<section>
		<RangeField
			id="hue"
			name="hue"
			label="Update hue"
			v-model="baseHue"
			:min="0"
			:max="359"
			:filled="false"
			:show-value="false"
			:track-background="hueTrack"
		>
			<template #label>
				<h4>
					Update hue <code>{{ baseHue }}</code>
				</h4>
			</template>
		</RangeField>
		<h4>From pure huw to pure white – 10 steps</h4>
		<div class="color-line" id="white-shift">
			<div
				class="color-box"
				v-for="i in 11"
				:style="`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) calc(w + ` + (i - 1) * 10 + `) b);`"
			>
				<p>{{ (i - 1) * 10 }}</p>
			</div>
		</div>
		<h4>From pure huw to pure black – 10 steps</h4>
		<div class="color-line" id="black-shift">
			<div
				class="color-box"
				v-for="i in 11"
				:style="
					`background-color: hwb(from ` + color + ` calc(h + ` + baseHue + `) w calc(b + ` + (i - 1) * 10 + `) );`
				"
			>
				<p style="filter: invert(1)">{{ (i - 1) * 10 }}</p>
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
	& * {
		margin-block-start: var(--space-3xs);
	}
}

p {
	font-size: var(--step--2);
	font-family: var(--font-hand);
	font-weight: 900;
	text-shadow: 0.5px 0.5px 0.5px var(--color-sys-invert-slight);
}
h4 {
	margin-block-start: 0.75em;
	margin-block-end: 0.5em;
}
</style>
