import { useEffect, useRef } from 'react';
import { AudioEngine } from '../engine/audio-engine';
import { useGuitarStore } from '../store/guitar-store';
import { DEFAULT_GUITAR_CONFIG } from '../core/guitar-model';

export function useAudioEngine() {
  const engineRef = useRef<AudioEngine | null>(null);
  const lastPluck = useGuitarStore(s => s.lastPluck);

  useEffect(() => {
    const engine = new AudioEngine(
      DEFAULT_GUITAR_CONFIG.strings.map(s => s.stringNumber)
    );
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lastPluck || !engineRef.current) return;
    const engine = engineRef.current;
    engine.ensureStarted().then(() => {
      engine.playPluck(lastPluck);
    });
  }, [lastPluck]);
}
