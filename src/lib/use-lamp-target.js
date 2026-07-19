import { lamp } from './lamp-state.svelte.js';

/**
 * use:lampTarget — while the pointer or keyboard focus is on this element,
 * the pendant lamp tilts to point at it. Leaving/blurring hands control
 * back to its idle sway.
 *
 * @param {HTMLElement} node
 */
export function lampTarget(node) {
	function aim() {
		const rect = node.getBoundingClientRect();
		lamp.lockOnto(rect.left + rect.width / 2, rect.top + rect.height / 2);
	}
	function release() {
		lamp.release();
	}

	node.addEventListener('mouseenter', aim);
	node.addEventListener('mouseleave', release);
	node.addEventListener('focus', aim);
	node.addEventListener('blur', release);

	return {
		destroy() {
			node.removeEventListener('mouseenter', aim);
			node.removeEventListener('mouseleave', release);
			node.removeEventListener('focus', aim);
			node.removeEventListener('blur', release);
		}
	};
}
