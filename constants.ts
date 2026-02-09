
import { Voice, Emotion } from './types.ts';

export const VOICES: Voice[] = [
  { 
    id: 'Puck', 
    name: 'Seepu (Insta Pro)', 
    description: 'Ultra punchy, high-impact narration for Reels.', 
    gender: 'male', 
    previewColor: 'from-yellow-400 via-orange-500 to-rose-500' 
  },
  { 
    id: 'Kore', 
    name: 'Kore (Elegance)', 
    description: 'Bright and premium for fashion or luxury reels.', 
    gender: 'female', 
    previewColor: 'from-pink-500 to-rose-500' 
  },
  { 
    id: 'Charon', 
    name: 'Charon (Cinema)', 
    description: 'Deep, resonant authority for intense visuals.', 
    gender: 'male', 
    previewColor: 'from-zinc-600 to-black' 
  },
  { 
    id: 'Zephyr', 
    name: 'Zephyr (Smooth)', 
    description: 'Calm, airy, and rhythmic for poetic typography.', 
    gender: 'female', 
    previewColor: 'from-cyan-400 to-indigo-600' 
  }
];

export const EMOTIONS: Emotion[] = [
  { id: 'vlog', label: 'Vlog', instruction: 'fast-paced, relatable, and casual', icon: 'fa-video' },
  { id: 'hype', label: 'Hype', instruction: 'extreme high energy, punchy, and excited', icon: 'fa-fire-flame-curved' },
  { id: 'dramatic', label: 'Dramatic', instruction: 'intense, serious, with dramatic pauses', icon: 'fa-masks-theater' },
  { id: 'story', label: 'Narrator', instruction: 'expressive storytelling tone', icon: 'fa-microphone' },
  { id: 'serious', label: 'Serious', instruction: 'formal, deep, and authoritative', icon: 'fa-user-tie' },
  { id: 'whisper', label: 'Whisper', instruction: 'soft, intimate, and quiet', icon: 'fa-wind' },
];

export const SAMPLE_RATE = 24000;
