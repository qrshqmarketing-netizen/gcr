// parts.js with a clipped ball of leaves for pots, kept apart so the pots' geometry stays out of the other scenes
import { foliage } from '../pavers/kit';
export * from './parts';
export const foliageBall = (kit, x, y, z, r, seed = 3) => foliage([{ x, y, z, r, n: 1.4 }], { seed: Math.round(seed), density: kit.small ? 700 : 1300, leaf: 0.055, wide: 0.36, color: '#5d6f3d' });
