<script setup>
usePlaygroundPage(
	'Images',
	'Image components from WWApe: LazyImg, SizedImage, PriorityCover, and BaseImage.',
);
</script>

<template>
	<PlaygroundShell
		title="Images"
		note="Sources are existing public files. LazyImg and BaseImage open FullScreenModal on click. Placeholders are ThumbHashes generated from those files during dev and build."
	>
		<PlaygroundSection title="PriorityCover" note="Eager cover used for the first cards and article headers. Raster covers keep a ThumbHash average color until the photo paints, then drop the placeholder and background. SVG covers keep their viewBox size.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="raster: /posts/design-tokens/design-tokens.webp">
					<PriorityCover
						src="/posts/design-tokens/design-tokens.webp"
						alt="Design Tokens cover"
						sizes="(max-width: 640px) 100vw, 420px"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="svg: /posts/simple-icon-system/simple-icon-system.svg">
					<PriorityCover
						src="/posts/simple-icon-system/simple-icon-system.svg"
						alt="Cover art for SVGs and Vue article"
						sizes="(max-width: 640px) 100vw, 420px"
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="SizedImage" note="Lazy by default, with a client-decoded ThumbHash placeholder and fade-in. eager uses the real src immediately and preloads. fill stretches the frame to a parent box, which homepage carousels use. After load, the placeholder and average-color background are removed so transparent pixels show the page.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="lazy, thumbhash from the generated map">
					<SizedImage
						src="/designs/hanuman-langur-skull/hanuman-langur-skull-tn.webp"
						alt="Outlined Hanuman Langur Skull"
						sizes="(max-width: 640px) 100vw, 420px"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="eager true">
					<SizedImage
						eager
						src="/posts/hwb-colors/hwb-colors.webp"
						alt="The HWB color wheel depiction"
						sizes="(max-width: 640px) 100vw, 420px"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="missing file fallback, no hash">
					<SizedImage
						src="/missing.svg"
						alt="Missing image fallback"
						sizes="(max-width: 640px) 100vw, 420px"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="fill true, parent box 4 / 3">
					<div class="fill-box">
						<SizedImage
							fill
							src="/posts/design-tokens/design-tokens.webp"
							alt="Design Tokens cover filling a reserved box"
							sizes="(max-width: 640px) 100vw, 420px"
						/>
					</div>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="transparent WebP: /posts/hwb-colors/hwb-colors-model.webp">
					<div class="transparent-stage">
						<SizedImage
							src="/posts/hwb-colors/hwb-colors-model.webp"
							alt="HWB color wheel with a transparent background"
							sizes="(max-width: 640px) 100vw, 420px"
						/>
					</div>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="LazyImg" note="Markdown ::lazy-img. Click to open the full-screen modal.">
			<div class="pg-stack">
				<PlaygroundSpecimen label="src + alt" wide>
					<LazyImg
						src="/designs/hanuman-langur-skull/hanuman-langur-skull.webp"
						alt="Hanuman Langur Skull"
					/>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="src + alt + desc" wide>
					<LazyImg
						src="/posts/design-tokens/slily.webp"
						alt="Description text under the img or video tag"
						desc="Description text under the img and video tags"
					/>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="BaseImage" note="Older content image, now using the same ThumbHash placeholder path. Still used on the HWB post.">
			<PlaygroundSpecimen label="src, alt, width, height, desc" wide>
				<BaseImage
					src="/posts/hwb-colors/hwb-colors-model.webp"
					alt="HWB color wheel diagram"
					:width="960"
					:height="960"
					desc="HWB color wheel diagram showing Hue, Whiteness, and Blackness."
				/>
			</PlaygroundSpecimen>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped>
.fill-box {
	aspect-ratio: 4 / 3;
	width: 100%;
	overflow: hidden;
}
.transparent-stage {
	background-color: var(--color-sys-invert-main);
	background-image:
		linear-gradient(45deg, var(--color-sys-dis) 25%, transparent 25%),
		linear-gradient(-45deg, var(--color-sys-dis) 25%, transparent 25%),
		linear-gradient(45deg, transparent 75%, var(--color-sys-dis) 75%),
		linear-gradient(-45deg, transparent 75%, var(--color-sys-dis) 75%);
	background-size: 16px 16px;
	background-position: 0 0, 0 8px, 8px -8px, -8px 0;
}
</style>
