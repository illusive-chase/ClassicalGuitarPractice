import { create } from 'zustand';
import type { PluckEvent } from '../core/types';
import { DEFAULT_GUITAR_CONFIG, getNoteAtFret, getStringConfig } from '../core/guitar-model';

interface GuitarStore {
  // State
  frets: Record<number, number>;       // stringNumber → current fret (0 = open)
  lastPluck: PluckEvent | null;
  activeKeys: Set<string>;             // currently held key codes

  // Actions
  setFret: (stringNumber: number, fret: number, keyCode: string) => void;
  releaseFret: (stringNumber: number, fret: number, keyCode: string) => void;
  pluck: (stringNumber: number) => PluckEvent | null;
  addActiveKey: (keyCode: string) => void;
  removeActiveKey: (keyCode: string) => void;
}

const initialFrets: Record<number, number> = {};
for (const s of DEFAULT_GUITAR_CONFIG.strings) {
  initialFrets[s.stringNumber] = 0;
}

export const useGuitarStore = create<GuitarStore>((set, get) => ({
  frets: { ...initialFrets },
  lastPluck: null,
  activeKeys: new Set(),

  setFret: (stringNumber, fret, keyCode) => {
    set(state => ({
      frets: { ...state.frets, [stringNumber]: fret },
      activeKeys: new Set(state.activeKeys).add(keyCode),
    }));
  },

  releaseFret: (stringNumber, fret, keyCode) => {
    set(state => {
      const newKeys = new Set(state.activeKeys);
      newKeys.delete(keyCode);
      // Only revert to open if this fret is still the active one
      if (state.frets[stringNumber] === fret) {
        return { frets: { ...state.frets, [stringNumber]: 0 }, activeKeys: newKeys };
      }
      return { activeKeys: newKeys };
    });
  },

  pluck: (stringNumber) => {
    const state = get();
    const fret = state.frets[stringNumber] ?? 0;
    const stringConfig = getStringConfig(DEFAULT_GUITAR_CONFIG, stringNumber);
    if (!stringConfig) return null;
    const note = getNoteAtFret(stringConfig, fret);
    const event: PluckEvent = { stringNumber, fret, note, timestamp: performance.now() };
    set({ lastPluck: event });
    return event;
  },

  addActiveKey: (keyCode) => {
    set(state => ({ activeKeys: new Set(state.activeKeys).add(keyCode) }));
  },

  removeActiveKey: (keyCode) => {
    set(state => {
      const newKeys = new Set(state.activeKeys);
      newKeys.delete(keyCode);
      return { activeKeys: newKeys };
    });
  },
}));
