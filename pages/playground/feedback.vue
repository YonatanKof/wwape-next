<script setup>
usePlaygroundPage(
	'Feedback and pagination',
	'ErrorMsg and Pagination states from WWApe.',
);

const error404 = { statusCode: 404 };
const error500 = { statusCode: 500 };
</script>

<template>
	<PlaygroundShell
		title="Feedback and pagination"
		note="Pagination links go to the real Designs pages. ErrorMsg buttons clear the error and leave this playground."
	>
		<PlaygroundSection title="Pagination" note="Hidden when totalPages is 1. Prev and next appear from 4 pages up.">
			<div class="pg-stack">
				<PlaygroundSpecimen label="totalPages 1, renders nothing" wide>
					<Pagination :current-page="1" :total-pages="1" base-url="/design" page-url="/design/page/" />
					<p class="empty-note">No pagination chrome at one page.</p>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="totalPages 2, currentPage 1" wide>
					<Pagination :current-page="1" :total-pages="2" base-url="/design" page-url="/design/page/" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="totalPages 3, currentPage 2" wide>
					<Pagination :current-page="2" :total-pages="3" base-url="/design" page-url="/design/page/" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="totalPages 8, currentPage 1" wide>
					<Pagination :current-page="1" :total-pages="8" base-url="/design" page-url="/design/page/" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="totalPages 8, currentPage 4" wide>
					<Pagination :current-page="4" :total-pages="8" base-url="/design" page-url="/design/page/" />
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="totalPages 8, currentPage 8" wide>
					<Pagination :current-page="8" :total-pages="8" base-url="/design" page-url="/design/page/" />
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>

		<PlaygroundSection title="ErrorMsg" note="Same component error.vue renders. Clipped here so the playground chrome stays visible.">
			<div class="pg-grid">
				<PlaygroundSpecimen label="statusCode 404">
					<div class="pg-frame pg-frame-clip error-frame">
						<ErrorMsg :error="error404" />
					</div>
				</PlaygroundSpecimen>
				<PlaygroundSpecimen label="statusCode 500">
					<div class="pg-frame pg-frame-clip error-frame">
						<ErrorMsg :error="error500" />
					</div>
				</PlaygroundSpecimen>
			</div>
		</PlaygroundSection>
	</PlaygroundShell>
</template>

<style scoped lang="scss">
.empty-note {
	margin: 0;
	color: var(--color-sys-slight);
	font-size: var(--step--1);
}

.error-frame :deep(main) {
	height: auto;
	min-height: 24rem;
}
</style>
