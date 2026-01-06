
import React, { useState, useRef, useEffect } from 'react';
import { VOICES, EMOTIONS } from './constants';
import { Voice, Emotion, GeneratedAudio } from './types';
import VoiceCard from './components/VoiceCard';
import HistoryItem from './components/HistoryItem';
import { ttsService } from './services/geminiService';

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<Voice>(VOICES[0]);
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion>(EMOTIONS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GeneratedAudio[]>([]);
  const [activeAudio, setActiveAudio] = useState<GeneratedAudio | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const { blob, audioUrl } = await ttsService.generateSpeech(
        text, 
        selectedVoice.id, 
        selectedEmotion.instruction
      );

      const newAudio: GeneratedAudio = {
        id: crypto.randomUUID(),
        text,
        voice: selectedVoice,
        emotion: selectedEmotion,
        timestamp: Date.now(),
        audioUrl,
        blob
      };

      setHistory(prev => [newAudio, ...prev]);
      setActiveAudio(newAudio);
    } catch (err: any) {
      console.error(err);
      setError('Generation failed. Keep text under 500 characters for best speed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (item: GeneratedAudio) => {
    const a = document.createElement('a');
    a.href = item.audioUrl;
    const date = new Date().toISOString().slice(0, 10);
    a.download = `CPEX_${item.voice.name.split(' ')[0]}_${item.emotion.id}_${date}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handlePlay = (item: GeneratedAudio) => {
    setActiveAudio(item);
  };

  useEffect(() => {
    if (activeAudio && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [activeAudio]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#080809]">
      {/* Sidebar - Control Panel */}
      <aside className="w-full lg:w-[420px] glass-panel border-r border-zinc-800/50 p-6 flex flex-col h-screen overflow-y-auto custom-scrollbar z-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 ring-1 ring-white/20">
              <i className="fas fa-bolt-lightning text-white text-lg"></i>
            </div>
            <h1 className="text-2xl font-black tracking-tighter gradient-text uppercase">CPEX <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded ml-1 align-top tracking-normal font-bold">STUDIO</span></h1>
          </div>
        </div>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Voice Profiles</label>
            <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">ULTRA REALISTIC</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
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

        <section className="mb-8">
          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4">Style & Emotion</label>
          <div className="grid grid-cols-3 gap-2">
            {EMOTIONS.map(emotion => (
              <button
                key={emotion.id}
                onClick={() => setSelectedEmotion(emotion)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 ${
                  selectedEmotion.id === emotion.id
                    ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-inner'
                    : 'bg-zinc-900/40 border-zinc-800/60 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                }`}
              >
                <i className={`fas ${emotion.icon} text-lg mb-1.5`}></i>
                <span className="text-[10px] font-bold tracking-tight">{emotion.label}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="mt-auto pt-6 border-t border-zinc-800/50">
          <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 shadow-xl">
             <div className="flex items-center gap-3 mb-3">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               <span className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">System Status</span>
             </div>
             <p className="text-[11px] text-zinc-500 leading-relaxed italic">
               "Seepu (Reels Edition)" is now active. Optimized for social media exports.
             </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-[#050505] relative overflow-hidden">
        {/* Background Decorative Effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] -mr-80 -mt-80 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] -ml-64 -mb-64 pointer-events-none"></div>

        <div className="flex-1 flex flex-col p-6 lg:p-12 relative z-10 max-w-5xl mx-auto w-full">
          <header className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-2 tracking-tight">
                Text to <span className="gradient-text">Reality.</span>
              </h2>
              <p className="text-zinc-500 font-medium">Create high-impact audio for your next Typography Reel.</p>
            </div>
            
            {isPlaying && (
              <div className="flex items-center gap-1.5 h-6">
                {[...Array(6)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-indigo-500 rounded-full animate-bounce" 
                    style={{ 
                      height: `${Math.random() * 100}%`,
                      animationDuration: `${0.5 + Math.random()}s`
                    }}
                  ></div>
                ))}
              </div>
            )}
          </header>

          <div className="flex-1 flex flex-col gap-6">
            <div className="relative glass-panel rounded-[2rem] p-1.5 overflow-hidden group shadow-2xl transition-all hover:border-zinc-700/50">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write your typography script here..."
                className="w-full h-56 lg:h-72 bg-zinc-900/40 text-white p-8 rounded-[1.8rem] focus:outline-none focus:ring-0 resize-none placeholder:text-zinc-700 text-xl font-medium leading-relaxed transition-all"
              />
              <div className="absolute bottom-8 right-8 flex items-center gap-4 bg-black/40 backdrop-blur px-3 py-1.5 rounded-full border border-white/5">
                <span className="text-[10px] font-bold text-zinc-500 tracking-widest">{text.length} / 500</span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-stretch gap-4">
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !text.trim()}
                className={`flex-1 px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-4 transition-all duration-500 ${
                  isGenerating || !text.trim()
                    ? 'bg-zinc-900 text-zinc-700 cursor-not-allowed border border-zinc-800'
                    : 'bg-white text-black hover:bg-indigo-500 hover:text-white shadow-2xl shadow-indigo-500/20 active:scale-[0.98]'
                }`}
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Synthesizing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-wand-magic-sparkles"></i>
                    Render Audio
                  </>
                )}
              </button>
              
              {activeAudio && (
                <div className="flex-[1.5] flex items-center gap-4 p-3 pr-6 rounded-2xl glass-panel border border-indigo-500/30 bg-indigo-500/5">
                   <div className="flex items-center gap-3 border-r border-zinc-800 pr-4">
                      <button 
                        onClick={() => {
                          if (audioRef.current) {
                            audioRef.current.currentTime = 0;
                            audioRef.current.play();
                          }
                        }}
                        className="w-12 h-12 rounded-xl bg-indigo-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <i className={`fas ${isPlaying ? 'fa-redo' : 'fa-play'} text-lg`}></i>
                      </button>
                   </div>
                   <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Previewing</p>
                      <audio 
                        ref={audioRef}
                        src={activeAudio.audioUrl} 
                        controls 
                        className="w-full h-8 opacity-40 hover:opacity-100 transition-opacity invert hue-rotate-180 brightness-150"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                      />
                   </div>
                   <button 
                    onClick={() => handleDownload(activeAudio)}
                    className="h-12 w-12 sm:w-auto sm:px-6 bg-zinc-100 hover:bg-white text-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <i className="fas fa-download"></i>
                    <span className="hidden sm:inline">Export</span>
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold flex items-center gap-3 animate-head-shake">
                <i className="fas fa-circle-exclamation text-base"></i>
                {error}
              </div>
            )}
          </div>

          <section className="mt-16 mb-20">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Studio History</h3>
                <span className="h-1 w-1 rounded-full bg-zinc-800"></span>
                <span className="text-xs text-zinc-700 font-bold">{history.length} Clips</span>
              </div>
              {history.length > 0 && (
                <button 
                  onClick={() => setHistory([])}
                  className="text-[10px] font-black text-zinc-600 hover:text-red-500 uppercase tracking-widest transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 border border-zinc-900 rounded-[2.5rem] bg-zinc-950/20 group hover:bg-zinc-950/40 transition-colors">
                <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-6 text-zinc-700 group-hover:scale-110 transition-transform duration-500">
                  <i className="fas fa-folder-open text-2xl"></i>
                </div>
                <p className="text-zinc-600 font-bold tracking-tight">Your rendered clips will appear here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {history.map(item => (
                  <HistoryItem 
                    key={item.id} 
                    item={item} 
                    onPlay={handlePlay}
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
