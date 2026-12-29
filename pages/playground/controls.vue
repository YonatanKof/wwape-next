<script setup>
usePlaygroundPage(
	'Controls',
	'The plain button, icon button, and color mode switch already used on WWApe.',
);

const clicks = ref(0);
</script>

<template>
	<PlaygroundShell
		title="Controls"
		note="These are the native button styles from style.scss, shown as they are today. Hover, press, and tab through them."
	>
		<PlaygroundSection title="Plain button" note="Global rule: mono label, brand text, raised brand shadow.">
			<div class="pg-row">
				<PlaygroundSpecimen label="default">
					<button type="button">Default</button>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="click handler">
					<button type="button" @click="clicks += 1">Clicked {{ clicks }}</button>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="disabled">
					<button type="button" disabled>Disabled</button>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="icon-btn" note="Used by ColorTokenEdit for the sample icon button.">
			<PlaygroundSpecimen label='class "icon-btn"'>
				<button class="icon-btn" type="button">
					<p>Sample button w/ icon</p>
					<SvgIconBase stroke-color="var(--color-brand-main)">
						<IconAuto />
					</SvgIconBase>
				</button>
			</PlaygroundSpecimen>
		</PlaygroundSection>

		<PlaygroundSection title="ColorModeSwitch" note="Still a native button with aria-label Color Mode. Dark tokens stay commented out site-wide.">
			<PlaygroundSpecimen label="ColorModeSwitch">
				<ColorModeSwitch />
			</PlaygroundSpecimen>
		</PlaygroundSection>
	</PlaygroundShell>
</template>
