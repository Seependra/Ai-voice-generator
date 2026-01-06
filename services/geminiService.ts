
import { GoogleGenAI, Modality } from "@google/genai";
import { SAMPLE_RATE } from "../constants";
import { decodeBase64, createWavBlob } from "./audioUtils";

const API_KEY = process.env.API_KEY || "";

export class GeminiTTSService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateSpeech(text: string, voiceName: string, emotionInstruction: string): Promise<{ blob: Blob, audioUrl: string }> {
    try {
      // Improved prompt for better emotional realism and faster processing
      const prompt = `Act as a professional voice actor. Speak the following text in a ${emotionInstruction} tone: "${text}"`;

      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voiceName },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        throw new Error("No audio received. Try a shorter text or check connection.");
      }

      const pcmBytes = decodeBase64(base64Audio);
      const wavBlob = createWavBlob(pcmBytes, SAMPLE_RATE);
      const audioUrl = URL.createObjectURL(wavBlob);

      return { blob: wavBlob, audioUrl };
    } catch (error) {
      console.error("TTS Generation Error:", error);
      throw error;
    }
  }
}

export const ttsService = new GeminiTTSService();
