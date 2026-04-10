import type { KeyMapping } from '../core/types';
import { DEFAULT_KEY_MAPPING } from '../core/key-mapping';

export interface InputEngineCallbacks {
  onFret: (stringNumber: number, fret: number, keyCode: string) => void;
  onReleaseFret: (stringNumber: number, fret: number, keyCode: string) => void;
  onPluck: (stringNumber: number, keyCode: string) => void;
}

export class InputEngine {
  private mapping: KeyMapping;
  private heldKeys = new Set<string>();
  private callbacks: InputEngineCallbacks;
  private handleKeyDown: (e: KeyboardEvent) => void;
  private handleKeyUp: (e: KeyboardEvent) => void;

  constructor(callbacks: InputEngineCallbacks, mapping: KeyMapping = DEFAULT_KEY_MAPPING) {
    this.mapping = mapping;
    this.callbacks = callbacks;

    this.handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code;

      // Suppress key repeat
      if (this.heldKeys.has(code)) return;
      this.heldKeys.add(code);

      // Check fretting
      const fretAction = this.mapping.fretting[code];
      if (fretAction) {
        e.preventDefault();
        this.callbacks.onFret(fretAction.string, fretAction.fret, code);
        return;
      }

      // Check plucking
      const pluckAction = this.mapping.plucking[code];
      if (pluckAction) {
        e.preventDefault();
        this.callbacks.onPluck(pluckAction.string, code);
        return;
      }
    };

    this.handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      this.heldKeys.delete(code);

      const fretAction = this.mapping.fretting[code];
      if (fretAction) {
        e.preventDefault();
        this.callbacks.onReleaseFret(fretAction.string, fretAction.fret, code);
      }
    };
  }

  attach() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  detach() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    this.heldKeys.clear();
  }
}
