<script>
	import { onMount } from 'svelte';
	import { lamp } from '$lib/lamp-state.svelte.js';

	let mount = $state(null);

	function updatePivot() {
		if (!mount) return;
		const rect = mount.getBoundingClientRect();
		lamp.setPivot(rect.left + rect.width / 2, rect.top);
	}

	onMount(() => {
		updatePivot();
		lamp.start();
		window.addEventListener('resize', updatePivot);
		return () => {
			window.removeEventListener('resize', updatePivot);
			lamp.stop();
		};
	});
</script>

<div class="lamp-mount" bind:this={mount} aria-hidden="true">
	<div class="lamp-arm" style="--angle: {lamp.angle}deg">
		<span class="cord"></span>
		<span class="shade">
			<span class="shade-rim"></span>
		</span>
		<span class="bulb"></span>
	</div>
</div>

<style>
	.lamp-mount {
		position: fixed;
		top: 0;
		left: 50%;
		width: 0;
		height: 0;
		z-index: 40;
		pointer-events: none;
	}

	.lamp-arm {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		transform: translateX(-50%) rotate(var(--angle));
		transform-origin: top center;
		will-change: transform;
	}

	.cord {
		width: 2px;
		height: 96px;
		background: linear-gradient(to bottom, rgba(244, 239, 228, 0.25), rgba(244, 239, 228, 0.45));
	}

	.shade {
		position: relative;
		width: 96px;
		height: 58px;
		clip-path: polygon(41% 0%, 59% 0%, 100% 100%, 0% 100%);
		background: linear-gradient(155deg, #2a2620 0%, #16130f 55%, #0c0a08 100%);
		box-shadow:
			inset 0 -6px 14px rgba(0, 0, 0, 0.55),
			0 18px 30px -12px rgba(0, 0, 0, 0.7);
	}

	.shade-rim {
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, rgba(255, 255, 255, 0.06), transparent 40%);
	}

	.bulb {
		width: 9px;
		height: 9px;
		margin-top: -3px;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 30%, #fff3d9, #ffb454 60%, #ff7a45 100%);
		box-shadow:
			0 0 18px 6px rgba(255, 179, 84, 0.85),
			0 0 60px 26px rgba(255, 140, 70, 0.35);
	}

	@media (prefers-reduced-motion: reduce) {
		.lamp-arm {
			transition: transform 0.4s ease;
		}
	}
</style>
