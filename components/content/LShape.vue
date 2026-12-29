<script setup>
defineProps({
	showPerspective: {
		type: Boolean,
		default: true,
	},
	showScale: {
		type: Boolean,
		default: true,
	},
	showRotation: {
		type: Boolean,
		default: true,
	},
	showAxleY: {
		type: Boolean,
		default: true,
	},
	showGridLine: {
		type: Boolean,
		default: true,
	},
});
const compPres = ref(55);
const compRotY = ref(320);
const compScale = ref(1);
const compAxleY = ref(6);
const compGridLineY = ref(-5);

</script>
<template>
	<div class="three-d-group">
		<div class="l-shape-cont">
			<div
				class="l-shape"
				v-bind:style="[
					{
						transform:
							'scale(' +
							compScale +
							') perspective(' +
							compPres +
							'em) translateY(' +
							compAxleY +
							'em) rotateY(' +
							compRotY +
							'deg) translateX(-8em)',
					},
				]"
			>
				<div class="face-me side side-1a">Side</div>
				<div class="face-me side side-1b"></div>
				<div class="face-me front front-1">Front</div>
				<div class="face-me front front-2">Front</div>
				<div class="face-me side side-2a">Other Side</div>
				<div class="face-me side side-2b"></div>
				<div class="face-me rear">Rear</div>
				<div class="face-me plane plane-top-1">Plane Top</div>
				<div class="face-me plane plane-top-2">Plane Top</div>
				<div class="face-me plane plane-bottom">Plane Bottom</div>
				<div class="face-me plane plane-bottom shadow"></div>
				<GridLine
					class="face-me grid-line"
					v-bind:style="[
						{
							transform: 'scaleX(2) scaleZ(2) rotateX(90deg) translateX(-2.5em) translateZ(' + compGridLineY + 'em)',
						},
					]"
				/>
			</div>
		</div>
		<fieldset class="pers-form">
			<RangeField
				v-if="showPerspective"
				id="perspective"
				label="Station Point (Wide or narrow)"
				v-model="compPres"
				:min="40"
				:max="300"
			/>
			<RangeField
				v-if="showScale"
				id="scale"
				label="Viewer size"
				v-model="compScale"
				:min="0.25"
				:max="1.5"
				:step="0.01"
			/>
			<RangeField
				v-if="showRotation"
				id="rot-y"
				label="Rotate around"
				v-model="compRotY"
				:min="-60"
				:max="400"
			/>
			<RangeField
				v-if="showAxleY"
				id="axel-y"
				label="Horizon Plane (Viewer Height)"
				v-model="compAxleY"
				:min="-5"
				:max="40"
			/>
			<RangeField
				v-if="showGridLine"
				id="grid-line-y"
				label="Ground Plane"
				v-model="compGridLineY"
				:min="-5"
				:max="25"
				:step="1"
			/>
		</fieldset>
	</div>
</template>

<style lang="scss" scoped>
$color-l-shape: hsl(35, 85%, 55%);

.three-d-group {
	z-index: 0;
	width: 100%;
	height: 40rem;
	background-color: var(--bg-primary);
	overflow: hidden;
	border-radius: var(--border-radius-xs);
	display: flex;
	@media screen and (max-width: 720px) {
		margin-inline-start: calc(var(--content-space) * -1);
		margin-inline-end: calc(var(--content-space) * -1);
		max-width: unset;
		width: calc(100% + 4rem);
		border-radius: 0;
	}
	margin-block-end: var(--space-md);
}
.l-shape-cont {
	width: 60%;
	padding: 2rem;
	padding-inline-end: 1rem;
}
.l-shape {
	font-size: 12px;
	font-weight: 900;
	width: 100%;
	height: 100%;
	backface-visibility: visible;
	transform-style: preserve-3d;
}
.face-me {
	display: block;
	position: absolute;
	font-family: sans-serif;
	color: white;
	text-align: center;
	background-color: $color-l-shape;
}
.side {
}
.side-1a {
	width: 10em;
	height: 30em;
	line-height: 30em;
	transform: translateX(10em) translateZ(5em);
}
.side-1b {
	width: 10em;
	height: 10em;
	line-height: 10em;
	transform: translateX(20em) translateY(20em) translateZ(5em);
}
.side-2a {
	width: 10em;
	height: 30em;
	line-height: 30em;
	transform: translateX(10em) rotateY(180deg) translateZ(5em);
}
.side-2b {
	width: 10em;
	height: 10em;
	line-height: 10em;
	transform: translateX(20em) rotateY(180deg) translateY(20em) translateZ(5em);
}
.front {
}
.front-1 {
	&::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		@include linear-gradient(0deg, black, 0.5, 100%);
	}
	width: 10em;
	height: 20em;
	line-height: 20em;
	transform: translateX(10em) rotateY(90deg) translateZ(5em);
}
.front-2 {
	&::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		@include linear-gradient(180deg, black, 0.2, 100%);
	}
	width: 10em;
	height: 10em;
	line-height: 10em;
	transform: translateX(20em) rotateY(90deg) translateY(20em) translateZ(5em);
}
.rear {
	&::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		@include linear-gradient(180deg, black, 0.2, 100%);
	}
	width: 10em;
	height: 30em;
	line-height: 30em;
	transform: translateX(10em) rotateY(-90deg) translateZ(5em);
}
.plane {
}
.plane-top-1 {
	&::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		@include linear-gradient(260deg, black, 0.15, 100%);
	}
	width: 10em;
	height: 10em;
	line-height: 10em;
	transform: translateX(10em) rotateX(90deg) translateZ(5em);
}
.plane-top-2 {
	&::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		@include linear-gradient(90deg, black, 0.35, 100%);
	}
	width: 10em;
	height: 10em;
	line-height: 10em;
	transform: translateX(20em) translateY(20em) rotateX(90deg) translateZ(5em);
}
.plane-bottom {
	width: 20em;
	height: 10em;
	line-height: 10em;
	transform: translateX(10em) translateY(20em) rotateX(-90deg) translateZ(5em);
}
.shadow {
	width: 20em;
	height: 10em;
	transform: translateX(10em) translateY(20.5em) rotateX(-90deg) translateZ(5em);
	background-color: rgba(black, 0.5);
	border-radius: var(--space-8xl);
	filter: blur(4em);
}
.grid-line {
	background-color: unset;
	g {
		stroke: var(--color-sys-dim);
	}
}
.pers-form {
	border: unset;
	margin: 4rem;
	width: 40%;
	min-width: 16rem;
	z-index: 100;
	padding: 2rem;
	display: flex;
	flex-direction: column;
	background-color: var(--color-sys-invert);
	box-shadow: var(--shadow-md);
	border-radius: var(--border-radius-xs);
	gap: var(--space-xs);
}
</style>
