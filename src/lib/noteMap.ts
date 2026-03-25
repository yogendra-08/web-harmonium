export interface Note {
  name: string;
  indianName: string;
  frequency: number;
  keyCode?: string;
  isBlack?: boolean;
}

// Musical note frequencies in Hz (4th octave)
const baseFrequencies: Record<string, number> = {
  'C': 261.63,
  'C#': 277.18,
  'D': 293.66,
  'D#': 311.13,
  'E': 329.63,
  'F': 349.23,
  'F#': 369.99,
  'G': 392.00,
  'G#': 415.30,
  'A': 440.00,
  'A#': 466.16,
  'B': 493.88,
};

// Indian note names mapping
const indianNoteNames: Record<string, string> = {
  'C': 'Sa',
  'C#': 'Re♭',
  'D': 'Re',
  'D#': 'Ga♭',
  'E': 'Ga',
  'F': 'Ma',
  'F#': 'Ma♯',
  'G': 'Pa',
  'G#': 'Dha♭',
  'A': 'Dha',
  'A#': 'Ni♭',
  'B': 'Ni',
};

// Keyboard mapping
const keyboardMapping: Record<string, string> = {
  'q': 'C',
  '1': 'C#',
  'w': 'D',
  '2': 'D#',
  'e': 'E',
  'r': 'F',
  '3': 'F#',
  't': 'G',
  '4': 'G#',
  'y': 'A',
  '5': 'A#',
  'u': 'B',
  'i': 'C2',
  '6': 'C#2',
  'o': 'D2',
  '7': 'D#2',
  'p': 'E2',
};

export const generateNotes = (octave: number = 4, transpose: number = 0): Note[] => {
  const notes: Note[] = [];
  const noteOrder = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  
  // Generate two octaves for better keyboard range
  for (let octaveOffset = 0; octaveOffset <= 1; octaveOffset++) {
    const actualOctave = octave + octaveOffset;
    
    noteOrder.forEach((noteName, index) => {
      const baseFreq = baseFrequencies[noteName];
      const frequency = baseFreq * Math.pow(2, actualOctave - 4 + transpose / 12);
      
      // Find keyboard mapping for this note
      const keyCode = Object.keys(keyboardMapping).find(
        key => keyboardMapping[key] === noteName + (octaveOffset > 0 ? '2' : '')
      ) || Object.keys(keyboardMapping).find(
        key => keyboardMapping[key] === noteName
      );
      
      notes.push({
        name: noteName,
        indianName: indianNoteNames[noteName],
        frequency,
        keyCode,
        isBlack: noteName.includes('#'),
      });
    });
  }
  
  return notes;
};

export const getNoteFromKey = (key: string, octave: number = 4, transpose: number = 0): Note | null => {
  const noteName = keyboardMapping[key.toLowerCase()];
  if (!noteName) return null;
  
  const baseNote = noteName.replace('2', '');
  const octaveOffset = noteName.includes('2') ? 1 : 0;
  const actualOctave = octave + octaveOffset;
  
  const baseFreq = baseFrequencies[baseNote];
  if (!baseFreq) return null;
  
  const frequency = baseFreq * Math.pow(2, actualOctave - 4 + transpose / 12);
  
  return {
    name: baseNote,
    indianName: indianNoteNames[baseNote],
    frequency,
    keyCode: key.toLowerCase(),
    isBlack: baseNote.includes('#'),
  };
};

export const allNotes = Object.keys(baseFrequencies);
export const blackKeys = allNotes.filter(note => note.includes('#'));
export const whiteKeys = allNotes.filter(note => !note.includes('#'));
