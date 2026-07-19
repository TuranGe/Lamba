<script>
	import { lamp } from '$lib/lamp-state.svelte.js';

	// Angular width of the fully-clear cone, and the soft feather around it.
	const HALF_WIDTH = 24; // degrees
	const FEATHER = 42; // degrees

	let beamCenter = $derived(180 + lamp.angle); // 0deg in conic-gradient points up, so "down" is 180
	let fadeInStart = $derived(beamCenter - HALF_WIDTH - FEATHER);
	let clearStart = $derived(beamCenter - HALF_WIDTH);
	let clearEnd = $derived(beamCenter + HALF_WIDTH);
	let fadeOutEnd = $derived(beamCenter + HALF_WIDTH + FEATHER);

	let maskImage = $derived(
		`conic-gradient(from 0deg at ${lamp.bulbX}px ${lamp.bulbY}px, ` +
			`#fff 0deg, #fff ${fadeInStart}deg, ` +
			`transparent ${clearStart}deg, transparent ${clearEnd}deg, ` +
			`#fff ${fadeOutEnd}deg, #fff 360deg)`
	);

	let glowTransform = $derived(`translateX(-50%) rotate(${lamp.angle}deg)`);
</script>

<div
	class="veil"
	style:mask-image={maskImage}
	style:-webkit-mask-image={maskImage}
></div>

<div
	class="glow"
	style:left="{lamp.bulbX}px"
	style:top="{lamp.bulbY}px"
	style:transform={glowTransform}
></div>

<style>
	.veil {
		position: fixed;
		inset: 0;
		z-index: 20;
		pointer-events: none;
		background: rgba(7, 6, 5, 0.42);
		backdrop-filter: blur(13px) saturate(0.85) brightness(0.82);
		-webkit-backdrop-filter: blur(13px) saturate(0.85) brightness(0.82);
		mask-repeat: no-repeat;
		-webkit-mask-repeat: no-repeat;
		will-change: -webkit-mask-image, mask-image;
	}

	.glow {
		position: fixed;
		width: 780px;
		height: 1400px;
		z-index: 15;
		pointer-events: none;
		transform-origin: top center;
		background: radial-gradient(
			ellipse 50% 32% at 50% 0%,
			rgba(255, 196, 140, 0.32),
			rgba(255, 150, 90, 0.14) 35%,
			transparent 65%
		);
		mix-blend-mode: screen;
		filter: blur(6px);
	}

	@media (prefers-reduced-motion: reduce) {
		.veil,
		.glow {
			transition: none;
		}
	}
</style>