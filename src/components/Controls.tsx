'use client';

import React from 'react';
import { audioEngine } from '@/lib/audioEngine';

interface ControlsProps {
  settings: {
    volume: number;
    reverb: boolean;
    octave: number;
    transpose: number;
    sustain: boolean;
  };
  onSettingsChange: (settings: any) => void;
}

const Controls: React.FC<ControlsProps> = ({ settings, onSettingsChange }) => {
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    audioEngine.updateVolume(newVolume);
    onSettingsChange({ ...settings, volume: newVolume });
  };

  const toggleReverb = () => {
    audioEngine.toggleReverb();
    onSettingsChange({ ...settings, reverb: !settings.reverb });
  };

  const changeOctave = (delta: number) => {
    const newOctave = settings.octave + delta;
    audioEngine.setOctave(newOctave);
    onSettingsChange({ ...settings, octave: newOctave });
  };

  const changeTranspose = (delta: number) => {
    const newTranspose = settings.transpose + delta;
    audioEngine.setTranspose(newTranspose);
    onSettingsChange({ ...settings, transpose: newTranspose });
  };

  const toggleSustain = () => {
    audioEngine.toggleSustain();
    onSettingsChange({ ...settings, sustain: !settings.sustain });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 m-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Harmonium Controls</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Volume Control */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Volume: {Math.round(settings.volume * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={settings.volume}
            onChange={handleVolumeChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Reverb Toggle */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Reverb Effect
          </label>
          <button
            onClick={toggleReverb}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              settings.reverb
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {settings.reverb ? 'Reverb ON' : 'Reverb OFF'}
          </button>
        </div>

        {/* Sustain Toggle */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Sustain Effect
          </label>
          <button
            onClick={toggleSustain}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              settings.sustain
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {settings.sustain ? 'Sustain ON' : 'Sustain OFF'}
          </button>
        </div>

        {/* Octave Control */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Octave: {settings.octave}
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => changeOctave(-1)}
              disabled={settings.octave <= 1}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              -
            </button>
            <span className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-center font-medium">
              {settings.octave}
            </span>
            <button
              onClick={() => changeOctave(1)}
              disabled={settings.octave >= 7}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* Transpose Control */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Transpose: {settings.transpose > 0 ? '+' : ''}{settings.transpose} semitones
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => changeTranspose(-1)}
              disabled={settings.transpose <= -12}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              -
            </button>
            <span className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-center font-medium">
              {settings.transpose > 0 ? '+' : ''}{settings.transpose}
            </span>
            <button
              onClick={() => changeTranspose(1)}
              disabled={settings.transpose >= 12}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* Current Settings Display */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Current Settings
          </label>
          <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-600 space-y-1">
            <div>🎵 Octave: {settings.octave}</div>
            <div>🎹 Transpose: {settings.transpose > 0 ? '+' : ''}{settings.transpose}</div>
            <div>🔊 Volume: {Math.round(settings.volume * 100)}%</div>
            <div>🌊 Reverb: {settings.reverb ? 'ON' : 'OFF'}</div>
            <div>🎶 Sustain: {settings.sustain ? 'ON' : 'OFF'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
