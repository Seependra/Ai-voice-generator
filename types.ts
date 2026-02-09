
export interface Voice {
  id: string;
  name: string;
  description: string;
  gender: 'male' | 'female' | 'neutral';
  previewColor: string;
}

export interface Emotion {
  id: string;
  label: string;
  instruction: string;
  icon: string;
}

export interface GeneratedAudio {
  id: string;
  text: string;
  voice: Voice;
  emotion: Emotion;
  intensity: number;
  timestamp: number;
  audioUrl: string;
  blob: Blob;
}
