import { useEffect, useRef } from 'react';
import { InputEngine } from '../engine/input-engine';
import { useGuitarStore } from '../store/guitar-store';

export function useInputEngine() {
  const engineRef = useRef<InputEngine | null>(null);
  const setFret = useGuitarStore(s => s.setFret);
  const releaseFret = useGuitarStore(s => s.releaseFret);
  const pluck = useGuitarStore(s => s.pluck);

  useEffect(() => {
    const engine = new InputEngine({
      onFret: (stringNumber, fret, keyCode) => {
        setFret(stringNumber, fret, keyCode);
      },
      onReleaseFret: (stringNumber, fret, keyCode) => {
        releaseFret(stringNumber, fret, keyCode);
      },
      onPluck: (stringNumber, _keyCode) => {
        pluck(stringNumber);
      },
    });

    engine.attach();
    engineRef.current = engine;

    return () => {
      engine.detach();
      engineRef.current = null;
    };
  }, [setFret, releaseFret, pluck]);
}
