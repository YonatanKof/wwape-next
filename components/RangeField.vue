<script setup lang="ts">
const model = defineModel<number | string>({ default: 0 });

const props = withDefaults(
	defineProps<{
		label: string;
		id?: string;
		name?: string;
		min?: number | string;
		max?: number | string;
		step?: number | string;
		unit?: string;
		disabled?: boolean;
		filled?: boolean;
		trackBackground?: string;
		hideLabel?: boolean;
		showValue?: boolean;
	}>(),
	{
		min: 0,
		max: 100,
		step: 1,
		unit: '',
		disabled: false,
		filled: true,
		hideLabel: false,
		showValue: true,
	},
);

const generatedId = useId();
const inputId = computed(() => props.id || generatedId);

const numericValue = computed(() => {
	const value = Number(model.value);
	return Number.isFinite(value) ? value : Number(props.min);
});

const progress = computed(() => {
	const min = Number(props.min);
	const max = Number(props.max);
	if (!props.filled || props.trackBackground || max === min) return '0%';
	const ratio = (numericValue.value - min) / (max - min);
	return `${Math.min(100, Math.max(0, ratio * 100))}%`;
});

const rangeStyle = computed(() => {
	const style: Record<string, string> = {
		'--range-progress': progress.value,
	};
	if (props.trackBackground) style['--range-track'] = props.trackBackground;
	return style;
});

const displayValue = computed(() => `${model.value}${props.unit}`);

const onInput = (event: Event) => {
	const value = (event.target as HTMLInputElement).value;
	model.value = Number(value);
};
</script>

<template>
	<div class="range-field" :class="{ 'range-field--disabled': disabled }">
		<div class="range-field__head">
			<label :for="inputId" :class="{ 'visually-hidden': hideLabel }">
				<slot name="label">{{ label }}</slot>
			</label>
			<output v-if="showValue" class="range-field__value" :for="inputId">{{ displayValue }}</output>
		</div>
		<input
			:id="inputId"
			:name="name"
			type="range"
			:min="min"
			:max="max"
			:step="step"
			:disabled="disabled"
			:value="numericValue"
			:style="rangeStyle"
			:data-custom-track="trackBackground ? '' : undefined"
			:aria-valuetext="displayValue"
			@input="onInput"
		/>
	</div>
</template>

<style lang="scss" scoped>
.range-field {
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
	width: 100%;
}

.range-field__head {
	@include flex-center(row, space-between, var(--space-xs));
}

.range-field__head label {
	font-size: var(--step-0);
}

.range-field__value {
	font-family: var(--font-mono);
	font-size: var(--step--1);
	color: var(--color-focus-main);
	font-variation-settings: 'MONO' 1;
}

.range-field--disabled {
	opacity: 0.7;
}
</style>
