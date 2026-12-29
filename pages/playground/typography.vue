<script setup>
usePlaygroundPage(
	'Typography',
	'WWApe type: headings, body, links, code, and the Recursive and Shantell Sans variable axes.',
);

const recWght = ref(400);
const recSlnt = ref(-15);
const recCrsv = ref(0);
const shanWght = ref(500);
const shanInfm = ref(100);
const shanBnce = ref(25);
const shanItal = ref(1);
const shanSpac = ref(0);
</script>

<template>
	<PlaygroundShell
		title="Typography"
		note="These samples use the same global type rules as the rest of the site. Hover a heading or a link to see the axis change."
	>
		<PlaygroundSection title="Headings" note="Shantell Sans, informal, slight italic. Sizes follow the Utopia steps.">
			<div class="pg-stack type-sample">
				<h1>Heading 1, step 5</h1>
				<h2>Heading 2, step 4</h2>
				<h3>Heading 3, step 3</h3>
				<h4>Heading 4, step 2</h4>
				<h5>Heading 5, step 1</h5>
				<h6>Heading 6, step 0</h6>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="Body" note="Body copy uses the system UI stack at step 1.">
			<div class="content-renderer type-sample">
				<p>
					I’m Yonatan Ben Knaan, a graphic designer from Tel Aviv. Body text sits at
					<code>--step-1</code> with pretty wrapping.
				</p>
				<p>
					Emphasis looks like <em>this italic</em>, and strong looks like <strong>this heavier weight</strong>.
					A footnote marker looks like this<sup>1</sup>.
				</p>
				<blockquote>
					<p>Design tokens are standardized, reusable variables that define visual properties.</p>
				</blockquote>
				<ul>
					<li>Unordered item with the hand-drawn marker</li>
					<li>Another item, still at the body size</li>
				</ul>
				<ol>
					<li>Ordered item</li>
					<li>Second ordered item</li>
				</ol>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="Links" note="Links use Recursive with a slant. The current route gets a heavier weight.">
			<div class="pg-row">
				<NuxtLink to="/design">Designs</NuxtLink>
				<NuxtLink to="/post">Posts</NuxtLink>
				<NuxtLink to="/playground/typography">This page, active</NuxtLink>
				<a href="https://wwape.com">External wwape.com</a>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="Code">
			<p>Inline <code>--color-brand-main</code> sits on a quiet chip.</p>
			<pre><code>const pageTitle = metaTitleData ? `${metaTitleData} by ${metaTitle}` : metaTitle;</code></pre>
		</PlaygroundSection>

		<PlaygroundSection title="Recursive, RecVar" note="Links and buttons use this face. CASL is pinned in the current webfont file. wght runs 300 to 800.">
			<div class="pg-grid">
				<label>
					wght {{ recWght }}
					<input v-model.number="recWght" type="range" min="300" max="800" step="10" />
				</label>
				<label>
					slnt {{ recSlnt }}
					<input v-model.number="recSlnt" type="range" min="-15" max="0" step="1" />
				</label>
				<label>
					CRSV {{ recCrsv }}
					<input v-model.number="recCrsv" type="range" min="0" max="1" step="0.1" />
				</label>
			</div>
			<p
				class="axis-sample rec"
				:style="{ fontVariationSettings: `'wght' ${recWght}, 'slnt' ${recSlnt}, 'CRSV' ${recCrsv}` }"
			>
				Recursive sample: Design systems, tokens, and a little mischief.
			</p>
			<div class="pg-row">
				<span class="rec" style="font-variation-settings: 'wght' 300, 'slnt' 0, 'CRSV' 0">wght 300</span>
				<span class="rec" style="font-variation-settings: 'wght' 400, 'slnt' -15, 'CRSV' 0">link default</span>
				<span class="rec" style="font-variation-settings: 'wght' 600, 'slnt' -7, 'CRSV' 0">link hover</span>
				<span class="rec" style="font-variation-settings: 'wght' 800, 'slnt' 0, 'CRSV' 0">wght 800</span>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="Shantell Sans" note="Headings use informal italic with a bounce axis. Hover eases INFM from 100 to 50.">
			<div class="pg-grid">
				<label>
					wght {{ shanWght }}
					<input v-model.number="shanWght" type="range" min="300" max="800" step="10" />
				</label>
				<label>
					INFM {{ shanInfm }}
					<input v-model.number="shanInfm" type="range" min="0" max="100" step="1" />
				</label>
				<label>
					BNCE {{ shanBnce }}
					<input v-model.number="shanBnce" type="range" min="-50" max="100" step="1" />
				</label>
				<label>
					ital {{ shanItal }}
					<input v-model.number="shanItal" type="range" min="0" max="1" step="0.1" />
				</label>
				<label>
					SPAC {{ shanSpac }}
					<input v-model.number="shanSpac" type="range" min="0" max="100" step="1" />
				</label>
			</div>
			<p
				class="axis-sample shan"
				:style="{
					fontVariationSettings: `'wght' ${shanWght}, 'INFM' ${shanInfm}, 'BNCE' ${shanBnce}, 'ital' ${shanItal}, 'SPAC' ${shanSpac}`,
				}"
			>
				Shantell sample: World Wide Ape
			</p>
			<div class="pg-row">
				<span class="shan" style="font-variation-settings: 'INFM' 100, 'wght' 500, 'BNCE' 25, 'ital' 1">heading rest</span>
				<span class="shan" style="font-variation-settings: 'INFM' 50, 'wght' 500, 'BNCE' 25, 'ital' 1">heading hover</span>
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.type-sample {
	max-width: 62ch;
}

.axis-sample {
	margin: 0;
	font-size: var(--step-3);
	line-height: 1.2;
}

.rec {
	font-family: var(--font-mono);
}

.shan {
	font-family: var(--font-hand);
}

label {
	display: flex;
	flex-direction: column;
	gap: var(--space-3xs);
	font-family: var(--font-mono);
	font-size: var(--step--1);
}

input[type='range'] {
	width: 100%;
}
</style>
