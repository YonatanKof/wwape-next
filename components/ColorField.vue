<script setup lang="ts">
const model = defineModel<string>({ default: '' });

const props = withDefaults(
	defineProps<{
		label: string;
		id?: string;
		name?: string;
		disabled?: boolean;
		hideLabel?: boolean;
		resolveFrom?: string;
	}>(),
	{
		disabled: false,
		hideLabel: false,
	},
);

const generatedId = useId();
const nativeId = computed(() => props.id || `${generatedId}-native`);
const hexId = computed(() => `${nativeId.value}-hex`);

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

const normalizeHex = (value: string): string | null => {
	const match = value.trim().match(HEX_PATTERN);
	if (!match) return null;
	let hex = match[1];
	if (hex.length === 3) hex = hex.split('').map((char) => char + char).join('');
	return `#${hex.toLowerCase()}`;
};

const channelToHex = (channel: number) =>
	Math.max(0, Math.min(255, Math.round(channel)))
		.toString(16)
		.padStart(2, '0');

const rgbToHex = (value: string): string | null => {
	const match = value.match(/rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/i);
	if (!match) return normalizeHex(value);
	return `#${channelToHex(Number(match[1]))}${channelToHex(Number(match[2]))}${channelToHex(Number(match[3]))}`;
};

// Canvas accepts any computed CSS color, including color(srgb ...) from color-mix().
const cssColorToHex = (value: string): string | null => {
	const canvas = document.createElement('canvas');
	canvas.width = 1;
	canvas.height = 1;
	const ctx = canvas.getContext('2d', { willReadFrequently: true });
	if (!ctx) return rgbToHex(value);
	ctx.fillStyle = '#000000';
	ctx.fillStyle = value;
	ctx.fillRect(0, 0, 1, 1);
	const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
	return `#${channelToHex(r)}${channelToHex(g)}${channelToHex(b)}`;
};

const resolveCssColor = (value: string): string | null => {
	const hex = normalizeHex(value);
	if (hex) return hex;
	if (!value || !import.meta.client) return null;

	const probe = document.createElement('span');
	probe.style.color = value;
	if (!probe.style.color) return null;
	document.body.appendChild(probe);
	const computed = getComputedStyle(probe).color;
	probe.remove();
	return cssColorToHex(computed);
};

// Native <input type="color"> only accepts #rrggbb. CSS variables and empty
// values are resolved for the picker without writing back to v-model.
const nativeHex = ref('#000000');
const hexDraft = ref('');
const hexInvalid = ref(false);

const syncFromModel = () => {
	const source = model.value || props.resolveFrom || '';
	const resolved = resolveCssColor(source) || normalizeHex(model.value) || '#000000';
	nativeHex.value = resolved;
	if (!hexInvalid.value) hexDraft.value = model.value ? resolved : resolved;
};

const emitHex = (hex: string) => {
	nativeHex.value = hex;
	hexDraft.value = hex;
	hexInvalid.value = false;
	model.value = hex;
};

const onPickerInput = (event: Event) => {
	const hex = normalizeHex((event.target as HTMLInputElement).value);
	if (hex) emitHex(hex);
};

const onHexInput = (event: Event) => {
	const next = (event.target as HTMLInputElement).value;
	hexDraft.value = next;
	const hex = normalizeHex(next);
	if (hex) {
		hexInvalid.value = false;
		nativeHex.value = hex;
		model.value = hex;
		return;
	}
	hexInvalid.value = next.trim().length > 0;
};

const onHexBlur = () => {
	const hex = normalizeHex(hexDraft.value);
	if (hex) {
		emitHex(hex);
		return;
	}
	if (!hexDraft.value.trim()) {
		hexDraft.value = nativeHex.value;
		hexInvalid.value = false;
		return;
	}
	hexInvalid.value = true;
};

const swatchBackground = computed(() => model.value || props.resolveFrom || nativeHex.value);

onMounted(syncFromModel);
watch(() => [model.value, props.resolveFrom], syncFromModel);
</script>

<template>
	<div class="color-field" :class="{ 'color-field--disabled': disabled }">
		<label class="color-field__label" :class="{ 'visually-hidden': hideLabel }" :for="hexId">
			<slot name="label">{{ label }}</slot>
		</label>
		<div class="color-field__controls">
			<label class="color-field__swatch" :for="nativeId" :style="{ background: swatchBackground }">
				<span class="visually-hidden">{{ label }} color picker</span>
				<input
					:id="nativeId"
					class="color-field__native visually-hidden"
					type="color"
					:name="name"
					:value="nativeHex"
					:disabled="disabled"
					:aria-label="`${label} color picker`"
					@input="onPickerInput"
				/>
			</label>
			<input
				:id="hexId"
				class="color-field__hex"
				type="text"
				spellcheck="false"
				autocomplete="off"
				:disabled="disabled"
				:value="hexDraft"
				:aria-invalid="hexInvalid ? 'true' : 'false'"
				:aria-describedby="hexInvalid ? `${hexId}-error` : undefined"
				placeholder="#000000"
				@input="onHexInput"
				@blur="onHexBlur"
			/>
		</div>
		<p v-if="hexInvalid" :id="`${hexId}-error`" class="color-field__error">
			Enter a hex color like #1a1a1a
		</p>
	</div>
</template>

<style lang="scss" scoped>
.color-field {
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
	width: 100%;
}

.color-field__label {
	font-size: var(--step-0);
}

.color-field__controls {
	display: flex;
	align-items: center;
	gap: var(--space-xs);
}

.color-field__swatch {
	@include focus();
	position: relative;
	display: block;
	flex: 0 0 auto;
	width: 2.75rem;
	height: 2.75rem;
	min-width: 2.75rem;
	min-height: 2.75rem;
	border-radius: var(--border-radius-sm);
	box-shadow:
		0 var(--space-4xs) var(--color-brand-main),
		inset 0 0 0 1px var(--color-brand-slight);
	cursor: pointer;
	transition:
		transform 0.25s ease-in-out,
		box-shadow 0.25s ease-in-out;
	transform: translateY(calc(var(--space-4xs) * -1));

	&:hover {
		transform: translateY(0);
		box-shadow:
			0 0 var(--color-brand-main),
			inset 0 0 0 1px var(--color-brand-main);
	}

	&:active {
		transform: translateY(var(--space-4xs));
	}

	// The native input is visually hidden, so the halo has to land on the swatch.
	&:focus-within {
		box-shadow:
			0 0 0 var(--space-3xs) var(--color-focus-slight),
			0 var(--space-4xs) var(--color-brand-main),
			inset 0 0 0 1px var(--color-brand-slight);
	}
}

.color-field__native {
	// Stay in the tab order and accessibility tree, but let the swatch be the
	// visible 44px target. The wrapping label still opens the OS picker.
	inset: 0;
	width: 1px;
	height: 1px;
	min-width: 0;
	min-height: 0;
	transform: none;
}

.color-field__hex {
	@include focus();
	flex: 1 1 8rem;
	min-width: 7rem;
	min-height: 2.75rem;
	padding: var(--space-2xs) var(--space-xs);
	border: none;
	border-radius: var(--border-radius-xs);
	background-color: var(--color-sys-invert-highlight);
	box-shadow: inset 0 0 0 1px var(--color-sys-dim);
	color: var(--color-sys-main);
	font-family: var(--font-mono);
	font-size: var(--step--1);
	font-variation-settings: 'MONO' 1;

	&[aria-invalid='true'] {
		box-shadow: inset 0 0 0 1px var(--color-caution-main);
	}
}

.color-field__error {
	margin: 0;
	color: var(--color-caution-main);
	font-size: var(--step--1);
}

.color-field--disabled {
	opacity: 0.7;

	.color-field__swatch {
		cursor: not-allowed;
		transform: none;
	}
}
</style>
