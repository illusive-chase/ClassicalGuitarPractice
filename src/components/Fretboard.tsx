import { useGuitarStore } from '../store/guitar-store';
import { DEFAULT_GUITAR_CONFIG, getNoteAtFret, formatNote } from '../core/guitar-model';

const STRINGS = DEFAULT_GUITAR_CONFIG.strings;
const FRET_COUNT = DEFAULT_GUITAR_CONFIG.fretCount;

// Layout constants
const PADDING_LEFT = 60;
const PADDING_RIGHT = 30;
const PADDING_TOP = 40;
const PADDING_BOTTOM = 40;
const STRING_SPACING = 36;
const FRET_SPACING = 90;
const NUT_WIDTH = 6;

const BOARD_WIDTH = PADDING_LEFT + FRET_COUNT * FRET_SPACING + PADDING_RIGHT;
const BOARD_HEIGHT = PADDING_TOP + (STRINGS.length - 1) * STRING_SPACING + PADDING_BOTTOM;

function stringY(index: number) {
  return PADDING_TOP + index * STRING_SPACING;
}

function fretX(fret: number) {
  return PADDING_LEFT + fret * FRET_SPACING;
}

// Position between two frets (for finger markers)
function fretMidX(fret: number) {
  if (fret === 0) return PADDING_LEFT - 20;
  return PADDING_LEFT + (fret - 0.5) * FRET_SPACING;
}

const STRING_COLORS = ['#e5e5e5', '#d4d4d4', '#c4c4c4', '#b0b0b0'];
const STRING_WIDTHS = [1, 1.3, 1.6, 2];

export function Fretboard() {
  const frets = useGuitarStore(s => s.frets);
  const lastPluck = useGuitarStore(s => s.lastPluck);

  return (
    <svg
      viewBox={`0 0 ${BOARD_WIDTH} ${BOARD_HEIGHT}`}
      className="w-full max-w-3xl mx-auto"
      style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.3))' }}
    >
      {/* Fretboard background */}
      <rect
        x={PADDING_LEFT - 10}
        y={PADDING_TOP - 16}
        width={FRET_COUNT * FRET_SPACING + 20}
        height={(STRINGS.length - 1) * STRING_SPACING + 32}
        rx={4}
        fill="#3d2b1f"
      />

      {/* Nut */}
      <rect
        x={PADDING_LEFT - NUT_WIDTH / 2}
        y={PADDING_TOP - 16}
        width={NUT_WIDTH}
        height={(STRINGS.length - 1) * STRING_SPACING + 32}
        fill="#f5f0e8"
        rx={1}
      />

      {/* Fret wires */}
      {Array.from({ length: FRET_COUNT }, (_, i) => i + 1).map(fret => (
        <line
          key={`fret-${fret}`}
          x1={fretX(fret)}
          y1={PADDING_TOP - 14}
          x2={fretX(fret)}
          y2={PADDING_TOP + (STRINGS.length - 1) * STRING_SPACING + 14}
          stroke="#8a7560"
          strokeWidth={2}
        />
      ))}

      {/* Fret position dots (3rd and 5th fret) */}
      {[3, 5].map(fret => (
        <circle
          key={`dot-${fret}`}
          cx={fretMidX(fret)}
          cy={PADDING_TOP + ((STRINGS.length - 1) * STRING_SPACING) / 2}
          r={4}
          fill="#5a4a3a"
        />
      ))}

      {/* Strings */}
      {STRINGS.map((s, idx) => (
        <line
          key={`string-${s.stringNumber}`}
          x1={PADDING_LEFT - 10}
          y1={stringY(idx)}
          x2={PADDING_LEFT + FRET_COUNT * FRET_SPACING + 10}
          y2={stringY(idx)}
          stroke={STRING_COLORS[idx]}
          strokeWidth={STRING_WIDTHS[idx]}
        />
      ))}

      {/* String labels (left side) */}
      {STRINGS.map((s, idx) => (
        <text
          key={`label-${s.stringNumber}`}
          x={PADDING_LEFT - 35}
          y={stringY(idx) + 5}
          fill="#888"
          fontSize={13}
          fontFamily="monospace"
          textAnchor="middle"
        >
          {formatNote(s.openNote)}
        </text>
      ))}

      {/* Fret number labels */}
      {Array.from({ length: FRET_COUNT }, (_, i) => i + 1).map(fret => (
        <text
          key={`fnum-${fret}`}
          x={fretMidX(fret)}
          y={PADDING_TOP - 24}
          fill="#666"
          fontSize={12}
          fontFamily="monospace"
          textAnchor="middle"
        >
          {fret}
        </text>
      ))}

      {/* Pressed fret indicators */}
      {STRINGS.map((s, idx) => {
        const fret = frets[s.stringNumber] ?? 0;
        if (fret === 0) return null;
        const note = getNoteAtFret(s, fret);
        const isPlucked = lastPluck?.stringNumber === s.stringNumber && lastPluck?.fret === fret;
        return (
          <g key={`finger-${s.stringNumber}`}>
            <circle
              cx={fretMidX(fret)}
              cy={stringY(idx)}
              r={12}
              fill={isPlucked ? '#f59e0b' : '#3b82f6'}
              opacity={0.9}
            />
            <text
              x={fretMidX(fret)}
              y={stringY(idx) + 4}
              fill="white"
              fontSize={10}
              fontFamily="monospace"
              textAnchor="middle"
              fontWeight="bold"
            >
              {formatNote(note)}
            </text>
          </g>
        );
      })}

      {/* Pluck flash on open strings */}
      {STRINGS.map((s, idx) => {
        const fret = frets[s.stringNumber] ?? 0;
        if (fret !== 0) return null;
        const isPlucked = lastPluck?.stringNumber === s.stringNumber && lastPluck?.fret === 0;
        if (!isPlucked) return null;
        return (
          <circle
            key={`pluck-open-${s.stringNumber}`}
            cx={PADDING_LEFT + 20}
            cy={stringY(idx)}
            r={8}
            fill="#f59e0b"
            opacity={0.7}
          >
            <animate
              attributeName="opacity"
              from="0.7"
              to="0"
              dur="0.4s"
              fill="freeze"
            />
            <animate
              attributeName="r"
              from="8"
              to="16"
              dur="0.4s"
              fill="freeze"
            />
          </circle>
        );
      })}
    </svg>
  );
}
