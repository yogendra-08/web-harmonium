'use client';

import React, { useState, useEffect } from 'react';
import Keyboard from '@/components/Keyboard';
import Controls from '@/components/Controls';
import { audioEngine } from '@/lib/audioEngine';

export default function Home() {
  const [isAudioInitialized, setIsAudioInitialized] = useState(false);
  const [settings, setSettings] = useState({
    volume: 0.5,
    reverb: false,
    octave: 4,
    transpose: 0,
    sustain: false,
  });

  useEffect(() => {
    // Check if audio engine is already initialized
    if (audioEngine.isInitialized()) {
      setIsAudioInitialized(true);
    }
  }, []);

  const initializeAudio = async () => {
    try {
      await audioEngine.resumeAudioContext();
      setIsAudioInitialized(true);
    } catch (error) {
      console.error('Failed to initialize audio:', error);
    }
  };

  if (!isAudioInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">🎵 Web Harmonium</h1>
            <p className="text-gray-600">Experience the beautiful sounds of Indian classical music</p>
          </div>
          
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
              <span className="text-3xl">🎹</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome to Web Harmonium</h2>
            <p className="text-sm text-gray-600 mb-4">
              Play music using your keyboard, mouse, or touch. Features authentic harmonium sounds with modern controls.
            </p>
          </div>

          <button
            onClick={initializeAudio}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Start Playing 🎵
          </button>

          <div className="mt-6 text-xs text-gray-500">
            <p>Click to enable audio and start playing</p>
            <p className="mt-1">Works with keyboard, mouse, and touch</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-xl">🎹</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Web Harmonium</h1>
                <p className="text-sm text-gray-600">Digital Indian Classical Instrument</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Octave:</span> {settings.octave} | 
                <span className="font-medium ml-2">Transpose:</span> {settings.transpose > 0 ? '+' : ''}{settings.transpose}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        <Controls settings={settings} onSettingsChange={setSettings} />
        <Keyboard settings={settings} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="text-center text-sm text-gray-600">
            <p>🎵 Web Harmonium - Play with keyboard (Q-P keys) or click/touch the keys</p>
            <p className="mt-1">Built with Next.js, Web Audio API, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
