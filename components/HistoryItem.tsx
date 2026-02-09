
import React from 'react';
import { GeneratedAudio } from '../types.ts';

interface HistoryItemProps {
  item: GeneratedAudio;
  onPlay: (item: GeneratedAudio) => void;
  onDownload: (item: GeneratedAudio) => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item, onPlay, onDownload }) => {
  return (
    <div className="flex items-center justify-between p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:bg-zinc-900 transition-all group hover:border-zinc-700">
      <div className="flex items-center gap-5 flex-1 min-w-0">
        <button 
          onClick={() => onPlay(item)}
          className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-zinc-800 group-hover:bg-indigo-600 rounded-xl transition-colors shadow-lg"
        >
          <i className="fas fa-play text-xs text-white"></i>
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 uppercase tracking-tighter border border-zinc-700/50">
              {item.voice.name}
            </span>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 uppercase tracking-tighter border border-indigo-500/20">
              {item.emotion.label} {item.intensity}%
            </span>
            <span className="text-[10px] text-zinc-500 font-bold ml-auto sm:ml-0">
              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <p className="text-sm text-zinc-400 truncate pr-4 font-medium italic">
            "{item.text}"
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
        <button 
          onClick={() => onDownload(item)}
          className="w-10 h-10 flex items-center justify-center hover:bg-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors"
          title="Download"
        >
          <i className="fas fa-download text-sm"></i>
        </button>
      </div>
    </div>
  );
};

export default HistoryItem;
