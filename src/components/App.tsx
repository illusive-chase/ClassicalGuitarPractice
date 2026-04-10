import { useState, useCallback } from 'react';
import * as Tone from 'tone';
import { Fretboard } from './Fretboard';
import { StatusBar } from './StatusBar';
import { useInputEngine } from '../hooks/useInputEngine';
import { useAudioEngine } from '../hooks/useAudioEngine';

export function App() {
  const [audioReady, setAudioReady] = useState(false);

  useInputEngine();
  useAudioEngine();

  const handleStart = useCallback(async () => {
    await Tone.start();
    setAudioReady(true);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 select-none">
      <h1 className="text-2xl font-bold text-neutral-300 mb-2 tracking-tight">
        Classico
      </h1>
      <p className="text-sm text-neutral-600 mb-8">
        Classical Guitar Keyboard Simulator
      </p>

      {!audioReady && (
        <button
          onClick={handleStart}
          className="mb-6 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg transition-colors cursor-pointer"
        >
          Click to Enable Audio
        </button>
      )}

      <Fretboard />
      <StatusBar />
    </div>
  );
}
