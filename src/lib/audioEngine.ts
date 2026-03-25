export interface AudioSettings {
  volume: number;
  reverb: boolean;
  octave: number;
  transpose: number;
  sustain: boolean;
}

export class AudioEngine {
  private audioContext: AudioContext | null = null;
  private masterGainNode: GainNode | null = null;
  private convolverNode: ConvolverNode | null = null;
  private reverbGainNode: GainNode | null = null;
  private activeOscillators: Map<string, OscillatorNode> = new Map();
  private activeGainNodes: Map<string, GainNode> = new Map();
  private settings: AudioSettings = {
    volume: 0.5,
    reverb: false,
    octave: 4,
    transpose: 0,
    sustain: false,
  };

  constructor() {
    this.initializeAudioContext();
  }

  private initializeAudioContext = () => {
    if (typeof window !== 'undefined' && !this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.setupAudioNodes();
      this.createReverbImpulse();
    }
  };

  private setupAudioNodes = () => {
    if (!this.audioContext) return;

    // Master gain node for volume control
    this.masterGainNode = this.audioContext.createGain();
    this.masterGainNode.gain.value = this.settings.volume;
    this.masterGainNode.connect(this.audioContext.destination);

    // Reverb nodes
    this.convolverNode = this.audioContext.createConvolver();
    this.reverbGainNode = this.audioContext.createGain();
    this.reverbGainNode.gain.value = 0;
    
    this.convolverNode.connect(this.reverbGainNode);
    this.reverbGainNode.connect(this.audioContext.destination);
  };

  private createReverbImpulse = () => {
    if (!this.audioContext || !this.convolverNode) return;

    const length = this.audioContext.sampleRate * 2; // 2 seconds of reverb
    const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate);
    
    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }
    
    this.convolverNode.buffer = impulse;
  };

  public resumeAudioContext = async () => {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
  };

  public playNote = (frequency: number, noteId: string) => {
    if (!this.audioContext || !this.masterGainNode) return;

    // Stop existing note if playing
    this.stopNote(noteId);

    // Create oscillator
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    // Configure oscillator for harmonium-like sound
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

    // Configure envelope for smooth attack and release
    const now = this.audioContext.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.02); // Quick attack
    gainNode.gain.exponentialRampToValueAtTime(0.2, now + 0.1); // Slight decay

    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(this.masterGainNode);

    if (this.settings.reverb && this.convolverNode) {
      gainNode.connect(this.convolverNode);
    }

    // Start oscillator
    oscillator.start(now);

    // Store references
    this.activeOscillators.set(noteId, oscillator);
    this.activeGainNodes.set(noteId, gainNode);
  };

  public stopNote = (noteId: string) => {
    if (!this.audioContext) return;

    const oscillator = this.activeOscillators.get(noteId);
    const gainNode = this.activeGainNodes.get(noteId);

    if (oscillator && gainNode) {
      const now = this.audioContext.currentTime;
      
      if (this.settings.sustain) {
        // Longer release for sustain
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
        
        oscillator.stop(now + 1.5);
        
        setTimeout(() => {
          this.cleanupNote(noteId);
        }, 1500);
      } else {
        // Normal release
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        
        oscillator.stop(now + 0.3);
        
        setTimeout(() => {
          this.cleanupNote(noteId);
        }, 300);
      }
    }
  };

  private cleanupNote = (noteId: string) => {
    this.activeOscillators.delete(noteId);
    this.activeGainNodes.delete(noteId);
  };

  public updateVolume = (volume: number) => {
    this.settings.volume = volume;
    if (this.masterGainNode) {
      this.masterGainNode.gain.setValueAtTime(volume, this.audioContext!.currentTime);
    }
  };

  public toggleReverb = () => {
    this.settings.reverb = !this.settings.reverb;
    if (this.reverbGainNode) {
      this.reverbGainNode.gain.setValueAtTime(
        this.settings.reverb ? 0.3 : 0,
        this.audioContext!.currentTime
      );
    }
  };

  public setOctave = (octave: number) => {
    this.settings.octave = Math.max(1, Math.min(7, octave));
  };

  public setTranspose = (semitones: number) => {
    this.settings.transpose = Math.max(-12, Math.min(12, semitones));
  };

  public toggleSustain = () => {
    this.settings.sustain = !this.settings.sustain;
  };

  public getSettings = (): AudioSettings => ({ ...this.settings });

  public stopAllNotes = () => {
    const noteIds = Array.from(this.activeOscillators.keys());
    noteIds.forEach(noteId => this.stopNote(noteId));
  };

  public isInitialized = (): boolean => {
    return this.audioContext !== null;
  };
}

// Global audio engine instance
export const audioEngine = new AudioEngine();
