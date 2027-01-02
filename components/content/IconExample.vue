<script setup>
const iconSize = ref(4);
const iconFillColor = ref('var(--color-focus-slight)');
const iconStrokeColor = ref('var(--color-sys-main)');
const iconStrokeWidth = ref(0.1125);
</script>

<template>
	<section>
		<div>
			<SvgIconBase
				:size="iconSize + `rem`"
				:fill-color="iconFillColor"
				:stroke-color="iconStrokeColor"
				:stroke-width="iconStrokeWidth + 'em'"
			>
				<IconAuto />
			</SvgIconBase>
			<SvgIconBase
				:size="iconSize + `rem`"
				:fill-color="iconFillColor"
				:stroke-color="iconStrokeColor"
				:stroke-width="iconStrokeWidth + 'em'"
			>
				<IconLight />
			</SvgIconBase>
			<SvgIconBase
				:size="iconSize + `rem`"
				:fill-color="iconFillColor"
				:stroke-color="iconStrokeColor"
				:stroke-width="iconStrokeWidth + 'em'"
			>
				<IconDark />
			</SvgIconBase>
		</div>
		<hr />
		<fieldset>
			<div>
				<RangeField
					id="icon-size"
					name="icon-size"
					label="Change size"
					unit="rem"
					v-model="iconSize"
					:min="1"
					:max="12"
					:step="0.01"
					:show-value="false"
				>
					<template #label>
						Change size → <em>{{ iconSize }}rem</em>
					</template>
				</RangeField>
				<ColorField id="icon-fill" name="icon-fill" label="Change fill color" v-model="iconFillColor">
					<template #label>
						Change fill color → <em>{{ iconFillColor }}</em>
					</template>
				</ColorField>
			</div>
			<div>
				<RangeField
					id="icon-stroke-width"
					name="icon-stroke-width"
					label="Change stroke width"
					unit="em"
					v-model="iconStrokeWidth"
					:min="0.05"
					:max="0.25"
					:step="0.01"
					:show-value="false"
				>
					<template #label>
						Change stroke width → <em>{{ iconStrokeWidth }}em</em>
					</template>
				</RangeField>
				<ColorField
					id="icon-stroke-color"
					name="icon-stroke-color"
					label="Change stroke color"
					v-model="iconStrokeColor"
				>
					<template #label>
						Change stroke color → <em>{{ iconStrokeColor }}</em>
					</template>
				</ColorField>
			</div>
		</fieldset>
	</section>
</template>

<style lang="scss" scoped>
section {
	padding: var(--space-m);
	background-color: var(--color-sys-invert-highlight);
	border-radius: var(--border-radius-sm);
	box-shadow: var(--shadow-md);
	margin-block-start: var(--space-s);
	margin-block-end: var(--space-m);
}
em {
	display: contents;
	color: var(--color-focus-main);
}
hr {
	margin-block-start: var(--space-xs);
	margin-block-end: var(--space-m);
}
fieldset {
	display: flex;
	gap: var(--space-m);
	border: unset;
}
fieldset div {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: var(--space-m);
}

@media (width <= $display-width-xs) {
	fieldset {
		flex-direction: column;
	}
}
</style>
