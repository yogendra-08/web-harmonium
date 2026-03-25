'use client';

import React, { useState, useCallback } from 'react';
import { generateNotes } from '@/lib/noteMap';
import { audioEngine } from '@/lib/audioEngine';
import Key from './Key';

interface KeyboardProps {
  settings: {
    volume: number;
    reverb: boolean;
    octave: number;
    transpose: number;
    sustain: boolean;
  };
}

const Keyboard: React.FC<KeyboardProps> = ({ settings }) => {
  const [pressedNotes, setPressedNotes] = useState<Set<string>>(new Set());

  const notes = generateNotes(settings.octave, settings.transpose);

  const handleNotePress = useCallback((note: any) => {
    const noteId = `${note.name}-${note.frequency}`;
    
    if (!pressedNotes.has(noteId)) {
      setPressedNotes(prev => new Set(prev).add(noteId));
      audioEngine.playNote(note.frequency, noteId);
    }
  }, [pressedNotes]);

  const handleNoteRelease = useCallback((note: any) => {
    const noteId = `${note.name}-${note.frequency}`;
    
    setPressedNotes(prev => {
      const newSet = new Set(prev);
      newSet.delete(noteId);
      return newSet;
    });
    
    audioEngine.stopNote(noteId);
  }, []);

  // Separate white and black keys for proper layout
  const whiteKeys = notes.filter(note => !note.isBlack);
  const blackKeys = notes.filter(note => note.isBlack);

  // Position black keys relative to white keys
  const getBlackKeyPosition = (index: number): number => {
    const blackKeyPattern = [0.5, 1.5, 3.5, 4.5, 5.5]; // Positions relative to white keys
    const patternIndex = index % 5;
    return blackKeyPattern[patternIndex] * 3; // 3rem is white key width
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative">
        {/* White keys */}
        <div className="flex relative">
          {whiteKeys.map((note, index) => (
            <Key
              key={`white-${note.name}-${index}`}
              note={note}
              isPressed={pressedNotes.has(`${note.name}-${note.frequency}`)}
              onPressed={handleNotePress}
              onReleased={handleNoteRelease}
            />
          ))}
        </div>

        {/* Black keys */}
        <div className="absolute top-0 left-0 flex">
          {blackKeys.map((note, index) => {
            const position = getBlackKeyPosition(index);
            const isSecondOctave = index >= 5;
            const octaveOffset = isSecondOctave ? whiteKeys.length * 3 : 0;
            
            return (
              <Key
                key={`black-${note.name}-${index}`}
                note={note}
                isPressed={pressedNotes.has(`${note.name}-${note.frequency}`)}
                onPressed={handleNotePress}
                onReleased={handleNoteRelease}
              />
            );
          })}
        </div>
      </div>

      {/* Keyboard hint */}
      <div className="mt-8 text-center text-sm text-gray-600">
        <p className="mb-2">Keyboard Mapping:</p>
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
          <div className="bg-gray-100 px-2 py-1 rounded">
            <span className="font-mono">Q W E R T Y U</span> = White keys
          </div>
          <div className="bg-gray-100 px-2 py-1 rounded">
            <span className="font-mono">1 2 3 4 5</span> = Black keys
          </div>
        </div>
      </div>
    </div>
  );
};

export default Keyboard;
