import type { KeyMapping } from './types';

/**
 * Default keyboard mapping for Phase 0 (4 strings × 5 frets).
 *
 * Left hand — Fretting (no sound):
 *   String 1 (E4): 1  2  3  4  5
 *   String 2 (B3): Q  W  E  R  T
 *   String 3 (G3): A  S  D  F  G
 *   String 4 (D3): Z  X  C  V  B
 *
 * Right hand — Plucking (produces sound):
 *   I → String 4, O → String 3, P → String 2, [ → String 1
 *
 * Keys are stored as `event.code` values for layout independence.
 */
export const DEFAULT_KEY_MAPPING: KeyMapping = {
  fretting: {
    // String 1 (E4) — frets 1-5
    'Digit1': { string: 1, fret: 1 },
    'Digit2': { string: 1, fret: 2 },
    'Digit3': { string: 1, fret: 3 },
    'Digit4': { string: 1, fret: 4 },
    'Digit5': { string: 1, fret: 5 },
    // String 2 (B3) — frets 1-5
    'KeyQ': { string: 2, fret: 1 },
    'KeyW': { string: 2, fret: 2 },
    'KeyE': { string: 2, fret: 3 },
    'KeyR': { string: 2, fret: 4 },
    'KeyT': { string: 2, fret: 5 },
    // String 3 (G3) — frets 1-5
    'KeyA': { string: 3, fret: 1 },
    'KeyS': { string: 3, fret: 2 },
    'KeyD': { string: 3, fret: 3 },
    'KeyF': { string: 3, fret: 4 },
    'KeyG': { string: 3, fret: 5 },
    // String 4 (D3) — frets 1-5
    'KeyZ': { string: 4, fret: 1 },
    'KeyX': { string: 4, fret: 2 },
    'KeyC': { string: 4, fret: 3 },
    'KeyV': { string: 4, fret: 4 },
    'KeyB': { string: 4, fret: 5 },
  },
  plucking: {
    'KeyI': { string: 4 },
    'KeyO': { string: 3 },
    'KeyP': { string: 2 },
    'BracketLeft': { string: 1 },
  },
};
