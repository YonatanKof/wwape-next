<script setup>
usePlaygroundPage(
	'Content demos',
	'Content components used inside WWApe posts: Callout, PrettyLink, QuoteBig, GridBlock, IconExample, and VideoTag.',
);
</script>

<template>
	<PlaygroundShell
		title="Content demos"
		note="These are the Vue components posts drop into markdown. Sample copy is taken from existing articles."
	>
		<PlaygroundSection title="Callout">
			<div class="pg-grid">
				<PlaygroundSpecimen label='icon default "👋"'>
					<Callout>Design tokens keep color, type, and space consistent.</Callout>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label='icon "💡"'>
					<Callout icon="💡">A short note with a different emoji.</Callout>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="QuoteBig">
			<div class="pg-stack">
				<PlaygroundSpecimen label='icon default "know"' wide>
					<QuoteBig
						title="Markdown?! Nuxt Content?! WTF?"
						desc="Markdown is a lightweight markup language. Nuxt Content lets Vue components live in MD files."
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label='icon "think"' wide>
					<QuoteBig
						icon="think"
						title="HWB is easier to reason about"
						desc="Hue stays put while whiteness and blackness move."
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="PrettyLink">
			<div class="pg-stack">
				<PlaygroundSpecimen label="default props" wide>
					<PrettyLink />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="title, desc, url, icon" wide>
					<PrettyLink
						title="Design Tokens"
						desc="A brief intro and visualisation of design tokens"
						url="/post/design-tokens/"
						icon="🎨"
						target="_self"
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="GridBlock" note="Two columns on wide screens, one column under the xs breakpoint.">
			<GridBlock col-num="2" gap="var(--space-m)">
				<GridUnit>
					<p>First unit. GridBlock repeats colNum columns.</p>
				</GridUnit>
				<GridUnit>
					<p>Second unit. Used around token editors and HWB notes.</p>
				</GridUnit>
			</GridBlock>
		</PlaygroundSection>

		<PlaygroundSection title="IconExample" note="The interactive SVG demo from the icon system and design tokens posts.">
			<IconExample />
		</PlaygroundSection>

		<PlaygroundSection title="VideoTag" note="Muted looping clip from the Pepperi design-system work.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="autoplay, muted, loop, showMesh false">
					<VideoTag
						src="/work/pepperi-design-system/DesignSystem-1.webm"
						src-mp4="/work/pepperi-design-system/DesignSystem-1.mp4"
						desc="Pepperi DS Storybook"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="controls true, showMesh true">
					<VideoTag
						src="/work/pepperi-design-system/brand.webm"
						src-mp4="/work/pepperi-design-system/brand.mp4"
						:controls="true"
						:show-mesh="true"
						aspect-ratio="16 / 9"
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>
