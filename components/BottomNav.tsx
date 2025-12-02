import React from 'react';
import { Grid, Mic, Layers, ShieldCheck } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  return (
    <div className="bg-black border-t border-gray-900 pb-safe pt-2 px-6">
      <div className="flex justify-between items-center max-w-md mx-auto h-16">
        
        <button 
          onClick={() => setView(AppView.WELCOME)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.WELCOME ? 'text-white' : 'text-gray-600'}`}
        >
          <Layers size={22} />
          <span className="text-[10px] font-medium tracking-wide">Welcome</span>
        </button>

        <button 
          onClick={() => setView(AppView.AGENT)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.AGENT ? 'text-neon' : 'text-gray-600'}`}
        >
          <div className={`p-1 rounded-full ${currentView === AppView.AGENT ? 'bg-neon/10' : ''}`}>
             <Mic size={24} />
          </div>
          <span className="text-[10px] font-medium tracking-wide">Agent</span>
        </button>

        <button 
          onClick={() => setView(AppView.VAULT)}
          className={`flex flex-col items-center gap-1 transition-colors ${currentView === AppView.VAULT ? 'text-white' : 'text-gray-600'}`}
        >
          <ShieldCheck size={22} />
          <span className="text-[10px] font-medium tracking-wide">Vault</span>
        </button>

      </div>
    </div>
  );
};