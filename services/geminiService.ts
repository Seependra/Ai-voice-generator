
import { GoogleGenAI, Modality } from "@google/genai";
import { SAMPLE_RATE } from "../constants.ts";
import { decodeBase64, createWavBlob } from "./audioUtils.ts";

const API_KEY = process.env.API_KEY || "";

export class GeminiTTSService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateSpeech(text: string, voiceName: string, emotionInstruction: string, intensity: number): Promise<{ blob: Blob, audioUrl: string }> {
    try {
      // Determine intensity prefix
      let intensityPrefix = "";
      if (intensity <= 20) intensityPrefix = "barely perceptible, extremely subtle ";
      else if (intensity <= 40) intensityPrefix = "slight, understated ";
      else if (intensity >= 60 && intensity < 85) intensityPrefix = "strong, clear ";
      else if (intensity >= 85) intensityPrefix = "extreme, over-the-top, maximum ";

      // Streamlined prompt for maximum response speed with acting instructions
      const prompt = `Professional Voice Acting [${intensityPrefix}${emotionInstruction}]: ${text}`;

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
        throw new Error("Empty audio response.");
      }

      const pcmBytes = decodeBase64(base64Audio);
      const wavBlob = createWavBlob(pcmBytes, SAMPLE_RATE);
      const audioUrl = URL.createObjectURL(wavBlob);

      return { blob: wavBlob, audioUrl };
    } catch (error) {
      console.error("TTS Service Error:", error);
      throw error;
    }
  }
}

export const ttsService = new GeminiTTSService();
