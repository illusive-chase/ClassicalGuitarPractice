export type PitchClass = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export interface Note {
  pitch: PitchClass;
  octave: number;
  midi: number;
}

export interface StringConfig {
  stringNumber: number; // 1-based, 1 = highest
  openNote: Note;
}

export interface GuitarConfig {
  strings: StringConfig[]; // ordered high to low
  fretCount: number;
}

export interface PluckEvent {
  stringNumber: number;
  fret: number;
  note: Note;
  timestamp: number;
}

export interface KeyMapping {
  fretting: Record<string, { string: number; fret: number }>;
  plucking: Record<string, { string: number }>;
}
