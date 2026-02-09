
import React, { useState, useRef, useEffect } from 'react';
import { VOICES, EMOTIONS } from './constants.ts';
import { Voice, Emotion, GeneratedAudio } from './types.ts';
import VoiceCard from './components/VoiceCard.tsx';
import HistoryItem from './components/HistoryItem.tsx';
import { ttsService } from './services/geminiService.ts';

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<Voice>(VOICES[0]);
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion>(EMOTIONS[0]);
  const [intensity, setIntensity] = useState(50);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GeneratedAudio[]>([]);
  const [activeAudio, setActiveAudio] = useState<GeneratedAudio | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visualizerHeights, setVisualizerHeights] = useState<number[]>(new Array(12).fill(20));

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Simulate visualizer animation
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setVisualizerHeights(new Array(12).fill(0).map(() => Math.random() * 80 + 20));
      }, 100);
    } else {
      setVisualizerHeights(new Array(12).fill(20));
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const { blob, audioUrl } = await ttsService.generateSpeech(
        text, 
        selectedVoice.id, 
        selectedEmotion.instruction,
        intensity
      );
      const newAudio: GeneratedAudio = {
        id: crypto.randomUUID(),
        text,
        voice: selectedVoice,
        emotion: selectedEmotion,
        intensity: intensity,
        timestamp: Date.now(),
        audioUrl,
        blob
      };
      setHistory(prev => [newAudio, ...prev]);
      setActiveAudio(newAudio);
    } catch (err: any) {
      setError('Synthesis failed. Check your API key or connection.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (item: GeneratedAudio) => {
    const a = document.createElement('a');
    a.href = item.audioUrl;
    const date = new Date().getTime();
    a.download = `CPEX_REEL_${item.voice.name.split(' ')[0]}_${item.emotion.id}_${date}.wav`;
    a.click();
  };

  useEffect(() => {
    if (activeAudio && audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [activeAudio]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#050506]">
      {/* LEFT SIDEBAR - CONTROL CENTER */}
      <aside className="w-full lg:w-[420px] glass-panel border-r border-zinc-800/40 p-8 flex flex-col h-screen overflow-y-auto custom-scrollbar z-20">
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/40 ring-1 ring-white/20">
              <i className="fas fa-waveform text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase leading-none text-white">CPEX</h1>
              <span className="text-[10px] text-zinc-500 font-bold tracking-[0.3em]">STUDIO v2.0</span>
            </div>
          </div>
        </header>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Voice Character</label>
            <div className="h-px flex-1 bg-zinc-800/50 mx-4"></div>
          </div>
          <div className="space-y-3">
            {VOICES.map(voice => (
              <VoiceCard 
                key={voice.id} 
                voice={voice} 
                isSelected={selectedVoice.id === voice.id}
                onSelect={setSelectedVoice}
              />
            ))}
          </div>
        </section>

        <section className="mb-10">
          <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-5">Select Tone</label>
          <div className="grid grid-cols-3 gap-3">
            {EMOTIONS.map(emotion => (
              <button
                key={emotion.id}
                onClick={() => setSelectedEmotion(emotion)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                  selectedEmotion.id === emotion.id
                    ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-400 shadow-[inset_0_0_20px_rgba(99,102,241,0.1)]'
                    : 'bg-zinc-900/30 border-zinc-800/50 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                }`}
              >
                <i className={`fas ${emotion.icon} text-xl mb-2`}></i>
                <span className="text-[10px] font-bold uppercase tracking-tighter">{emotion.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Emotion Strength</label>
            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{intensity}%</span>
          </div>
          <div className="px-2">
            <input 
              type="range" 
              min="1" 
              max="100" 
              value={intensity} 
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 transition-all hover:accent-indigo-400"
            />
            <div className="flex justify-between mt-3 text-[9px] font-bold text-zinc-600 uppercase tracking-widest">
              <span>Subtle</span>
              <span>Balanced</span>
              <span>Extreme</span>
            </div>
          </div>
        </section>

        <footer className="mt-auto pt-8">
          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
               <i className="fab fa-instagram text-2xl text-white"></i>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium leading-relaxed">
              <span className="text-white font-bold block mb-1 underline decoration-indigo-500 underline-offset-4">Pro Tip:</span>
              High intensity works best for "Hype" and "Dramatic" typography reels.
            </p>
          </div>
        </footer>
      </aside>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[160px] -mr-96 -mt-96 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] -ml-80 -mb-80 pointer-events-none"></div>

        <div className="flex-1 flex flex-col p-8 lg:p-16 max-w-6xl mx-auto w-full relative z-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="text-5xl lg:text-7xl font-black text-white mb-4 tracking-tighter">
                Audio for <span className="gradient-text">Creators.</span>
              </h2>
              <p className="text-zinc-500 text-lg font-medium max-w-md">Instantly render studio-grade voices for your typography reels.</p>
            </div>
            
            {/* Real-time Visualizer */}
            <div className="flex items-end gap-1.5 h-16 px-6 py-2 bg-zinc-900/20 rounded-3xl border border-zinc-800/50 backdrop-blur-sm">
              {visualizerHeights.map((h, i) => (
                <div 
                  key={i} 
                  className={`w-1.5 rounded-full transition-all duration-100 ${isPlaying ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-zinc-800'}`}
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>

          <div className="space-y-8 flex-1">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-10 group-focus-within:opacity-20 transition-opacity"></div>
              <div className="relative glass-panel rounded-[2.5rem] p-2 overflow-hidden">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste your script... 'In a world where everything is fast, quality is the only currency.'"
                  className="w-full h-64 lg:h-80 bg-zinc-950/40 text-white p-10 rounded-[2.2rem] focus:outline-none resize-none placeholder:text-zinc-800 text-2xl font-medium leading-relaxed tracking-tight"
                />
                <div className="absolute bottom-10 right-10 flex items-center gap-4">
                  <span className="text-xs font-bold text-zinc-600 tracking-widest uppercase">{text.length} chars</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col xl:flex-row items-stretch gap-5">
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !text.trim()}
                className={`flex-1 px-12 py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-4 shadow-2xl transition-all duration-500 ${
                  isGenerating || !text.trim()
                    ? 'bg-zinc-900 text-zinc-700 cursor-not-allowed border border-zinc-800'
                    : 'btn-primary'
                }`}
              >
                {isGenerating ? (
                  <>
                    <div className="w-6 h-6 border-3 border-current border-t-transparent rounded-full animate-spin"></div>
                    RENDERING STUDIO AUDIO...
                  </>
                ) : (
                  <>
                    <i className="fas fa-play-circle text-2xl"></i>
                    GENERATE REEL AUDIO
                  </>
                )}
              </button>
              
              {activeAudio && (
                <div className="xl:flex-[1.5] flex items-center gap-5 p-4 pr-8 rounded-3xl glass-panel border border-indigo-500/30 bg-indigo-500/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <button 
                    onClick={() => {
                      if (audioRef.current) {
                        audioRef.current.currentTime = 0;
                        audioRef.current.play();
                      }
                    }}
                    className="w-16 h-16 rounded-2xl bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
                  >
                    <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-xl`}></i>
                  </button>
                   <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-black text-indigo-400 tracking-[0.2em] uppercase">Master Output</span>
                        <div className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"></div>
                      </div>
                      <audio 
                        ref={audioRef}
                        src={activeAudio.audioUrl} 
                        className="w-full h-8 brightness-150 invert hue-rotate-180 opacity-60"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                        controls
                      />
                   </div>
                   <button 
                    onClick={() => handleDownload(activeAudio)}
                    className="h-16 px-8 bg-zinc-100 hover:bg-white text-black rounded-2xl font-black text-sm flex items-center gap-3 transition-all shadow-lg hover:shadow-white/5"
                  >
                    <i className="fas fa-cloud-arrow-down text-lg"></i>
                    EXPORT .WAV
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold flex items-center gap-4 animate-bounce">
                <i className="fas fa-triangle-exclamation text-lg"></i>
                {error}
              </div>
            )}
          </div>

          <section className="mt-20 mb-20">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xs font-black text-zinc-600 uppercase tracking-[0.4em]">Project Library</h3>
              <div className="h-px flex-1 bg-zinc-900 mx-8"></div>
            </div>
            
            {history.length === 0 ? (
              <div className="py-24 border border-dashed border-zinc-900 rounded-[3rem] flex flex-col items-center justify-center text-zinc-700">
                <i className="fas fa-folder-open text-4xl mb-4 opacity-20"></i>
                <p className="font-bold tracking-tight">Your exports will live here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {history.map(item => (
                  <HistoryItem 
                    key={item.id} 
                    item={item} 
                    onPlay={() => {
                      setActiveAudio(item);
                      if (audioRef.current) audioRef.current.currentTime = 0;
                    }}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
