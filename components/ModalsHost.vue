<script setup>
import { ModalsContainer } from 'vue-final-modal';
import { ensureVfm } from '~/composables/ensureVfm';

ensureVfm();
</script>

<template>
	<ClientOnly>
		<ModalsContainer />
	</ClientOnly>
</template>
