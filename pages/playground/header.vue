<script setup>
usePlaygroundPage(
	'Header and nav',
	'Header, footer, logo, color mode switch, and icon pieces from WWApe.',
);
</script>

<template>
	<PlaygroundShell
		title="Header and nav"
		note="The live header and footer stay on the page. These frames show the same components in isolation, including the simple header used on unpublished pages. Nav links use their visible text as the accessible name."
	>
		<PlaygroundSection title="AppHeader">
			<div class="pg-stack">
				<PlaygroundSpecimen label="isSimple false, default site nav" wide>
					<div class="pg-frame">
						<AppHeader />
					</div>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="isSimple true" wide>
					<div class="pg-frame">
						<AppHeader is-simple />
					</div>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="AppFooter">
			<PlaygroundSpecimen label="default footer" wide>
				<div class="pg-frame">
					<AppFooter />
				</div>
			</PlaygroundSpecimen>
		</PlaygroundSection>

		<PlaygroundSection title="Logo, switch, and chevron">
			<div class="pg-row">
				<PlaygroundSpecimen label="ScriptKofLogo">
					<ScriptKofLogo class="logo" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="ColorModeSwitch, commented out in the live header">
					<ColorModeSwitch />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="Chevron">
					<Chevron class="chevron" />
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="SvgIconBase" note="Default size 1.25rem, stroke var(--color-sys-main).">
			<div class="pg-row">
				<PlaygroundSpecimen label="IconLight">
					<SvgIconBase>
						<IconLight />
					</SvgIconBase>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="IconDark">
					<SvgIconBase>
						<IconDark />
					</SvgIconBase>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="IconAuto">
					<SvgIconBase>
						<IconAuto />
					</SvgIconBase>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label='size 2.5rem, stroke-color var(--color-brand-main)'>
					<SvgIconBase size="2.5rem" stroke-color="var(--color-brand-main)">
						<IconLight />
					</SvgIconBase>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.logo {
	width: var(--space-2xl);
	height: var(--space-2xl);
}

.chevron {
	width: var(--space-l);
	height: var(--space-l);
}
</style>
