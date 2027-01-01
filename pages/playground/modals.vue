<script setup>
import { useModal } from 'vue-final-modal';
import { ensureVfm } from '~/composables/ensureVfm';
import FlowChartModal from '~/components/FlowChartModal.vue';
import ModalMelio from '~/components/ModalMelio.vue';
import FullScreenModal from '~/components/FullScreenModal.vue';
import symbolData from '~/assets/data/FlowchartSymbols.json';

usePlaygroundPage(
	'Modals',
	'FlowChartModal, ModalMelio, and FullScreenModal from WWApe, opened with the same vue-final-modal setup as the site.',
);

ensureVfm();

const symbol = symbolData[0];

const { open: openFlow, close: closeFlow } = useModal({
	component: FlowChartModal,
	attrs: {
		title: symbol.name,
		description: symbol.description,
		shape: symbol.shape,
		bigImage: symbol.bigImage,
		onConfirm() {
			closeFlow();
		},
	},
});

const { open: openMelio, close: closeMelio } = useModal({
	component: ModalMelio,
	attrs: {
		onConfirm() {
			closeMelio();
		},
	},
});

const { open: openFull, close: closeFull } = useModal({
	component: FullScreenModal,
	attrs: {
		onClose() {
			closeFull();
		},
	},
	slots: {
		default: `<img src="/designs/hanuman-langur-skull/hanuman-langur-skull.webp" alt="Hanuman Langur Skull" />`,
	},
});
</script>

<template>
	<ModalsHost />
	<PlaygroundShell
		title="Modals"
		note="Open each dialog, then close it with the action button, overlay, Escape, or a downward swipe on a small screen."
	>
		<div class="pg-grid">
			<PlaygroundSpecimen label="FlowChartModal: title, shape, description, bigImage">
				<div class="pg-stack">
					<p>Used by FlowChartItem on the flowchart symbols post.</p>
					<button type="button" @click="openFlow">Open {{ symbol.name }}</button>
				</div>
			</PlaygroundSpecimen>
			<PlaygroundSpecimen label="ModalMelio: fixed copy, CV download, Got it">
				<div class="pg-stack">
					<p>Used on the unpublished Melio and design-systems temp pages.</p>
					<button type="button" @click="openMelio">Open Melio reasons</button>
				</div>
			</PlaygroundSpecimen>
			<PlaygroundSpecimen label="FullScreenModal: default slot + Close">
				<div class="pg-stack">
					<p>LazyImg and BaseImage open this with a larger image.</p>
					<button type="button" @click="openFull">Open full screen image</button>
				</div>
			</PlaygroundSpecimen>
		</div>
	</PlaygroundShell>
</template>
