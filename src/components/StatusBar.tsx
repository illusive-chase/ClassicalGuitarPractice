import { useGuitarStore } from '../store/guitar-store';
import { formatNote } from '../core/guitar-model';

const FRET_HINTS = [
  { label: 'String 1 (E4)', keys: '1 2 3 4 5' },
  { label: 'String 2 (B3)', keys: 'Q W E R T' },
  { label: 'String 3 (G3)', keys: 'A S D F G' },
  { label: 'String 4 (D3)', keys: 'Z X C V B' },
];

const PLUCK_HINTS = [
  { label: 'Str 4', key: 'I' },
  { label: 'Str 3', key: 'O' },
  { label: 'Str 2', key: 'P' },
  { label: 'Str 1', key: '[' },
];

export function StatusBar() {
  const lastPluck = useGuitarStore(s => s.lastPluck);

  return (
    <div className="mt-8 space-y-6">
      {/* Now playing */}
      <div className="text-center">
        {lastPluck ? (
          <div>
            <span className="text-3xl font-bold text-amber-400">
              {formatNote(lastPluck.note)}
            </span>
            <span className="ml-3 text-sm text-neutral-500">
              String {lastPluck.stringNumber}, Fret {lastPluck.fret}
            </span>
          </div>
        ) : (
          <span className="text-neutral-600 text-sm">
            Press a pluck key (I / O / P / [) to play
          </span>
        )}
      </div>

      {/* Key mapping reference */}
      <div className="flex gap-8 justify-center text-xs text-neutral-500">
        {/* Fretting */}
        <div>
          <div className="text-neutral-400 font-semibold mb-2 uppercase tracking-wider">
            Left Hand — Fret
          </div>
          <div className="space-y-1 font-mono">
            {FRET_HINTS.map(h => (
              <div key={h.label} className="flex gap-2">
                <span className="text-neutral-600 w-24 text-right">{h.label}</span>
                <span className="text-neutral-400">{h.keys}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plucking */}
        <div>
          <div className="text-neutral-400 font-semibold mb-2 uppercase tracking-wider">
            Right Hand — Pluck
          </div>
          <div className="space-y-1 font-mono">
            {PLUCK_HINTS.map(h => (
              <div key={h.key} className="flex gap-2">
                <span className="inline-block w-6 h-6 leading-6 text-center bg-neutral-800 rounded border border-neutral-700 text-neutral-300">
                  {h.key}
                </span>
                <span className="text-neutral-500 leading-6">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
