import { thumbHashToAverageRGBA, thumbHashToDataURL } from 'thumbhash';

export type ThumbhashEntry = { hash: string; width: number; height: number };

export const TRANSPARENT_PIXEL =
	'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

export function thumbhashPath(src?: string) {
	if (!src) return '';
	return src.split('?')[0];
}

export function base64ToBytes(b64: string): Uint8Array {
	const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
	const bin =
		typeof atob !== 'undefined' ? atob(normalized) : Buffer.from(normalized, 'base64').toString('binary');
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}

export function decodeThumbhashPlaceholder(hash?: string) {
	if (!hash) return undefined;
	try {
		return thumbHashToDataURL(base64ToBytes(hash));
	} catch {
		return undefined;
	}
}

export function thumbhashAverageColor(hash?: string) {
	if (!hash) return undefined;
	try {
		const { r, g, b, a } = thumbHashToAverageRGBA(base64ToBytes(hash));
		return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
	} catch {
		return undefined;
	}
}
