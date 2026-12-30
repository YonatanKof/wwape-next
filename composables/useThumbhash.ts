import thumbhashMap from '#thumbhashes';
import { thumbhashPath, type ThumbhashEntry } from '~/utils/thumbhash';

const map = thumbhashMap as Record<string, ThumbhashEntry>;

export function lookupThumbhash(src?: string) {
	const path = thumbhashPath(src);
	return path ? map[path] : undefined;
}

export function useThumbhashMap() {
	return map;
}
