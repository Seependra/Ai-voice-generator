
import React from 'react';
import { Voice } from '../types.ts';

interface VoiceCardProps {
  voice: Voice;
  isSelected: boolean;
  onSelect: (voice: Voice) => void;
}

const VoiceCard: React.FC<VoiceCardProps> = ({ voice, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(voice)}
      className={`relative flex flex-col items-start p-4 rounded-xl transition-all duration-300 text-left group ${
        isSelected 
          ? 'bg-zinc-800 ring-2 ring-indigo-500 shadow-lg shadow-indigo-500/20' 
          : 'bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800'
      }`}
    >
      <div className={`w-10 h-10 rounded-full mb-3 bg-gradient-to-br ${voice.previewColor} flex items-center justify-center shadow-lg`}>
        <i className={`fas ${voice.gender === 'female' ? 'fa-venus' : 'fa-mars'} text-white`}></i>
      </div>
      <h3 className="font-bold text-zinc-100">{voice.name}</h3>
      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
        {voice.description}
      </p>
      
      {isSelected && (
        <div className="absolute top-2 right-2">
          <div className="bg-indigo-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
            <i className="fas fa-check text-[10px]"></i>
          </div>
        </div>
      )}
    </button>
  );
};

export default VoiceCard;
