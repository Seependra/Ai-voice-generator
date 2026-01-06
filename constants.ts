
import { Voice, Emotion } from './types';

export const VOICES: Voice[] = [
  { 
    id: 'Puck', 
    name: 'Seepu (Reels Edition)', 
    description: 'Energetic and punchy. Perfect for Insta Reels & Typography.', 
    gender: 'male', 
    previewColor: 'from-yellow-400 to-orange-500' 
  },
  { 
    id: 'Kore', 
    name: 'Kore', 
    description: 'Crisp and bright, perfect for narrations.', 
    gender: 'female', 
    previewColor: 'from-pink-500 to-rose-500' 
  },
  { 
    id: 'Charon', 
    name: 'Charon', 
    description: 'Deep, resonant, and authoritative.', 
    gender: 'male', 
    previewColor: 'from-slate-600 to-slate-800' 
  },
  { 
    id: 'Fenrir', 
    name: 'Fenrir', 
    description: 'Warm and friendly storytelling voice.', 
    gender: 'male', 
    previewColor: 'from-orange-500 to-amber-600' 
  },
  { 
    id: 'Zephyr', 
    name: 'Zephyr', 
    description: 'Smooth, airy, and calming.', 
    gender: 'female', 
    previewColor: 'from-emerald-400 to-teal-600' 
  }
];

export const EMOTIONS: Emotion[] = [
  { id: 'neutral', label: 'Neutral', instruction: 'natural and calm', icon: 'fa-minus' },
  { id: 'vlog', label: 'Vlog', instruction: 'casual, relatable, and slightly fast-paced for a vlog', icon: 'fa-camera' },
  { id: 'hype', label: 'Hype', instruction: 'high energy, punchy, and excited for a promotion', icon: 'fa-fire' },
  { id: 'story', label: 'Story', instruction: 'expressive, slow, and captivating like a narrator', icon: 'fa-book-open' },
  { id: 'dramatic', label: 'Dramatic', instruction: 'intense, emotional, and serious with heavy pauses', icon: 'fa-masks-theater' },
  { id: 'whisper', label: 'Whisper', instruction: 'whispering quietly and intimately', icon: 'fa-comment-dots' },
];

export const SAMPLE_RATE = 24000;
