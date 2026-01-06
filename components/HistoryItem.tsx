
import React from 'react';
import { GeneratedAudio } from '../types';

interface HistoryItemProps {
  item: GeneratedAudio;
  onPlay: (item: GeneratedAudio) => void;
  onDownload: (item: GeneratedAudio) => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item, onPlay, onDownload }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 transition-colors group">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button 
          onClick={() => onPlay(item)}
          className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-zinc-800 hover:bg-indigo-600 rounded-full transition-colors"
        >
          <i className="fas fa-play text-xs"></i>
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
              {item.voice.name}
            </span>
            <span className="text-xs text-zinc-500">
              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <p className="text-sm text-zinc-300 truncate pr-4">
            {item.text}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => onDownload(item)}
          className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white"
          title="Download"
        >
          <i className="fas fa-download"></i>
        </button>
      </div>
    </div>
  );
};

export default HistoryItem;
