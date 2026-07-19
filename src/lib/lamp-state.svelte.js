// Shared reactive state for the pendant lamp.
//
// Behaviour:
//  - idle: the lamp sways gently left and right, like a lantern in a draft.
//  - locked: while the cursor (or keyboard focus) rests on a "lamp target",
//    the lamp eases its tilt to point straight at that target and holds it.
//  - releasing the target smoothly hands control back to the idle sway,
//    picking up wherever the idle wave naturally is at that moment.

const IDLE_SPEED = 0.55; // phase speed of the idle sway
const IDLE_SWING = 9; // degrees, max idle tilt
const LOCK_EASE = 7; // higher = snaps onto a target faster
const IDLE_EASE = 2.4; // higher = settles back into the sway faster
const MAX_ANGLE = 36; // degrees, hard clamp so the lamp never over-rotates

function lerp(a, b, t) {
	return a + (b - a) * t;
}

class LampState {
	angle = $state(0); // current tilt, degrees. 0 = hanging straight down.
	locked = $state(false);
	pivotX = $state(0); // viewport-space mounting point (the ceiling hook)
	pivotY = $state(0);
	armLength = $state(150); // px from pivot to bulb tip, used to place the light cone

	#targetAngle = 0;
	#idlePhase = Math.random() * Math.PI * 2;
	#raf = null;
	#last = 0;
	#reducedMotion = false;

	get bulbX() {
		// CSS `rotate(angle)` turns a point hanging straight down towards
		// -sin(angle), not +sin(angle) — this mirrors that so the light
		// cone's origin lands exactly on the rendered bulb tip.
		return this.pivotX - this.armLength * Math.sin((this.angle * Math.PI) / 180);
	}

	get bulbY() {
		return this.pivotY + this.armLength * Math.cos((this.angle * Math.PI) / 180);
	}

	start() {
		if (this.#raf || typeof window === 'undefined') return;
		this.#reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
		this.#last = performance.now();
		const step = (t) => {
			const dt = Math.min((t - this.#last) / 1000, 1 / 20);
			this.#last = t;
			this.#tick(dt);
			this.#raf = requestAnimationFrame(step);
		};
		this.#raf = requestAnimationFrame(step);
	}

	stop() {
		if (this.#raf) cancelAnimationFrame(this.#raf);
		this.#raf = null;
	}

	setPivot(x, y) {
		this.pivotX = x;
		this.pivotY = y;
	}

	lockOnto(clientX, clientY) {
		const dx = clientX - this.pivotX;
		const dy = Math.max(clientY - this.pivotY, 40);
		// Negative dx here mirrors the fix in bulbX — see the comment there.
		let deg = (Math.atan2(-dx, dy) * 180) / Math.PI;
		deg = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, deg));
		this.#targetAngle = deg;
		this.locked = true;
		if (this.#reducedMotion) this.angle = deg;
	}

	release() {
		this.locked = false;
	}

	#tick(dt) {
		if (this.#reducedMotion) return; // angle is set directly on lock, and idle sway is skipped
		if (this.locked) {
			this.angle = lerp(this.angle, this.#targetAngle, 1 - Math.exp(-LOCK_EASE * dt));
		} else {
			this.#idlePhase += dt * IDLE_SPEED;
			const idleAngle = Math.sin(this.#idlePhase) * IDLE_SWING;
			this.angle = lerp(this.angle, idleAngle, 1 - Math.exp(-IDLE_EASE * dt));
		}
	}
}

export const lamp = new LampState();