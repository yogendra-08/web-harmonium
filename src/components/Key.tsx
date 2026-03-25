'use client';

import React, { useState, useEffect } from 'react';
import { Note } from '@/lib/noteMap';
import { audioEngine } from '@/lib/audioEngine';

interface KeyProps {
  note: Note;
  isPressed: boolean;
  onPressed: (note: Note) => void;
  onReleased: (note: Note) => void;
}

const Key: React.FC<KeyProps> = ({ note, isPressed, onPressed, onReleased }) => {
  const [isKeyPressed, setIsKeyPressed] = useState(false);
  const [isTouched, setIsTouched] = useState(false);

  const isActive = isPressed || isKeyPressed || isTouched;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === note.keyCode) {
        e.preventDefault();
        setIsKeyPressed(true);
        onPressed(note);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === note.keyCode) {
        e.preventDefault();
        setIsKeyPressed(false);
        onReleased(note);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [note, onPressed, onReleased]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    onPressed(note);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    e.preventDefault();
    onReleased(note);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsTouched(true);
    onPressed(note);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsTouched(false);
    onReleased(note);
  };

  const baseClasses = `
    relative select-none transition-all duration-75 ease-out
    ${note.isBlack 
      ? 'bg-gray-900 hover:bg-gray-800 text-white z-10' 
      : 'bg-white hover:bg-gray-100 text-gray-900 border border-gray-300'
    }
    ${isActive 
      ? note.isBlack 
        ? 'bg-gray-700 scale-95' 
        : 'bg-gray-200 scale-95'
      : ''
    }
    ${note.isBlack ? 'rounded-b-md' : 'rounded-b-lg'}
  `;

  const keyStyles = note.isBlack 
    ? { width: '2rem', height: '5rem', margin: '0 -1rem 0 -1rem' }
    : { width: '3rem', height: '7rem' };

  return (
    <div
      className={baseClasses}
      style={keyStyles}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Key label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <div className="text-xs font-semibold">
          {note.indianName}
        </div>
        <div className="text-xs opacity-60">
          {note.name}
        </div>
        {note.keyCode && (
          <div className="text-xs opacity-40 mt-1">
            {note.keyCode.toUpperCase()}
          </div>
        )}
      </div>

      {/* Visual feedback for active state */}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-20 rounded-b-md" />
      )}

      {/* Shadow effect */}
      {!isActive && (
        <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black/10 to-transparent rounded-b-md" />
      )}
    </div>
  );
};

export default Key;
