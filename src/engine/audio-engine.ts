import * as Tone from 'tone';
import type { PluckEvent } from '../core/types';
import { noteToToneName } from '../core/guitar-model';

/**
 * Audio engine using Tone.js.
 *
 * Phase 0: Uses a plucked-string synth since we don't have real samples yet.
 * Each string gets its own synth for monophonic-per-string behavior
 * (re-plucking a string stops the previous note).
 */
export class AudioEngine {
  private synths = new Map<number, Tone.Synth>();
  private started = false;

  constructor(stringNumbers: number[]) {
    for (const sn of stringNumbers) {
      const synth = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: {
          attack: 0.005,
          decay: 0.4,
          sustain: 0.2,
          release: 1.5,
        },
      }).toDestination();
      this.synths.set(sn, synth);
    }
  }

  async ensureStarted(): Promise<void> {
    if (!this.started) {
      await Tone.start();
      this.started = true;
    }
  }

  playPluck(event: PluckEvent) {
    const synth = this.synths.get(event.stringNumber);
    if (!synth) return;
    const name = noteToToneName(event.note);
    synth.triggerAttackRelease(name, '2n');
  }

  dispose() {
    for (const synth of this.synths.values()) {
      synth.dispose();
    }
    this.synths.clear();
  }
}
