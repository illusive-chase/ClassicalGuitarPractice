import { type PitchClass, type Note, type GuitarConfig, type StringConfig } from './types';

const PITCH_CLASSES: PitchClass[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
];

export function midiToNote(midi: number): Note {
  const octave = Math.floor(midi / 12) - 1;
  const pitch = PITCH_CLASSES[midi % 12];
  return { pitch, octave, midi };
}

export function noteToMidi(pitch: PitchClass, octave: number): number {
  return (octave + 1) * 12 + PITCH_CLASSES.indexOf(pitch);
}

/** Get the note produced at a given string + fret position */
export function getNoteAtFret(stringConfig: StringConfig, fret: number): Note {
  return midiToNote(stringConfig.openNote.midi + fret);
}

/** Format a Note as a human-readable string (e.g. "F#4") */
export function formatNote(note: Note): string {
  return `${note.pitch}${note.octave}`;
}

/** Format a Note as Tone.js-compatible string (e.g. "F#4") — same format */
export function noteToToneName(note: Note): string {
  return `${note.pitch}${note.octave}`;
}

// Phase 0: 4 strings (1-4), frets 0-5
export const DEFAULT_GUITAR_CONFIG: GuitarConfig = {
  fretCount: 5,
  strings: [
    { stringNumber: 1, openNote: midiToNote(noteToMidi('E', 4)) }, // E4
    { stringNumber: 2, openNote: midiToNote(noteToMidi('B', 3)) }, // B3
    { stringNumber: 3, openNote: midiToNote(noteToMidi('G', 3)) }, // G3
    { stringNumber: 4, openNote: midiToNote(noteToMidi('D', 3)) }, // D3
  ],
};

export function getStringConfig(config: GuitarConfig, stringNumber: number): StringConfig | undefined {
  return config.strings.find(s => s.stringNumber === stringNumber);
}
