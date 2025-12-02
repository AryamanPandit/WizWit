import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BottomNav } from './components/BottomNav';
import { Button } from './components/Button';
import { AgentSimulation } from './components/AgentSimulation';
import { AppView } from './types';
import { Sparkles, Brain, Lock, ChevronRight, X, ArrowRight, Wallet, Fingerprint, Mail } from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.WELCOME);
  
  // Agent Setup State
  const [urlInput, setUrlInput] = useState('');
  const [instructionInput, setInstructionInput] = useState('');
  const [isAgentRunning, setIsAgentRunning] = useState(false);

  // Initial Logic to start simulation
  const handleStartAgent = () => {
    if (urlInput && instructionInput) {
      setIsAgentRunning(true);
    }
  };

  const handleResetAgent = () => {
    setIsAgentRunning(false);
    setUrlInput('');
    setInstructionInput('');
  };

  const renderWelcome = () => (
    <div className="flex-1 flex flex-col p-6 animate-fade-in relative overflow-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[60%] bg-gradient-to-b from-gray-900 to-transparent opacity-50 rounded-[100%] pointer-events-none blur-3xl"></div>

      <div className="flex-1 flex flex-col justify-center items-center text-center z-10">
        <h1 className="text-5xl font-black tracking-tighter mb-2">
          WizWit
        </h1>
        <p className="text-gray-500 text-sm mb-12">Pioneering the Post-AI Creative Economy.</p>

        {/* SonicChain Card */}
        <div className="bg-surface w-full rounded-3xl p-6 border border-gray-800 text-left mb-8 shadow-2xl relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Brain size={100} />
           </div>
           
           <div className="flex items-center gap-3 mb-4">
             <div className="bg-cyan-500/20 p-2 rounded-xl text-cyan-400">
               <Sparkles size={24} />
             </div>
             <div>
               <h3 className="font-bold text-xl">WizWit Agent</h3>
               <p className="text-gray-500 text-[10px] uppercase tracking-wider">Powered by WhaleWit Engine</p>
             </div>
           </div>

           <p className="text-gray-400 text-sm mb-6 leading-relaxed">
             Enter the new era of knowledge impartation. 
             Automate your educational workflows with autonomous agents.
           </p>

           <Button variant="primary" fullWidth onClick={() => setCurrentView(AppView.AGENT)}>
             Explore the Platform <ArrowRight size={16} />
           </Button>
        </div>

      </div>
    </div>
  );

  const renderAgentSetup = () => (
    <div className="flex-1 flex flex-col p-6 animate-fade-in overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-1">Knowledge Agent</h1>
        <p className="text-gray-500 text-sm">Automate your tasks on any platform.</p>
      </div>

      {/* Input Form */}
      <div className="space-y-6">
        
        {/* URL Input */}
        <div className="space-y-2">
           <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Target Platform URL</label>
           <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-gray-500">https://</span>
             </div>
             <input 
               type="text" 
               className="w-full bg-surface border border-gray-800 rounded-2xl py-4 pl-20 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all"
               placeholder="canvas.instructure.com"
               value={urlInput}
               onChange={(e) => setUrlInput(e.target.value)}
             />
           </div>
        </div>

        {/* Task Input */}
        <div className="space-y-2">
           <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Agent Instructions</label>
           <textarea 
             className="w-full h-32 bg-surface border border-gray-800 rounded-2xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all resize-none"
             placeholder="e.g. Log in, go to History 101, find the latest quiz, and complete it based on the course materials."
             value={instructionInput}
             onChange={(e) => setInstructionInput(e.target.value)}
           />
        </div>

        {/* Tags / Config */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Task Type</label>
          <div className="flex gap-2 flex-wrap">
            <span className="bg-surfaceHighlight border border-gray-700 rounded-full px-3 py-1 text-xs text-gray-300 flex items-center gap-1">
              Assignment <X size={10} className="cursor-pointer" />
            </span>
            <span className="bg-surfaceHighlight border border-gray-700 rounded-full px-3 py-1 text-xs text-gray-300 flex items-center gap-1">
              Research <X size={10} className="cursor-pointer" />
            </span>
            <span className="text-gray-600 text-xs py-1 px-2">+ Add tag...</span>
          </div>
        </div>

        {/* Status Card (Only visual if not running) */}
        {!isAgentRunning && urlInput && instructionInput && (
          <div className="bg-surface border border-gray-800 rounded-2xl p-5 animate-pulse">
            <h3 className="text-lg font-bold mb-4 text-gray-300">Ready to Deploy</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">System Check</span>
                <span className="text-green-400">100%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-neon w-full"></div>
              </div>
               <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Gemini 2.5 Flash</span>
                <span className="text-green-400">Online</span>
              </div>
              <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-neon w-1/3"></div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-500">
               <Lock size={10} />
               <span>Your session is secure and execution is sandboxed.</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pt-6">
        <Button 
          variant="primary" 
          fullWidth 
          onClick={handleStartAgent}
          disabled={!urlInput || !instructionInput}
          className={!urlInput || !instructionInput ? 'opacity-50 cursor-not-allowed' : ''}
        >
          Activate WizWit Agent
        </Button>
      </div>

    </div>
  );

  const renderVault = () => (
    <div className="flex-1 flex flex-col p-6 animate-fade-in justify-center">
       <div className="text-center space-y-6">
          <Lock size={48} className="mx-auto text-gray-700" />
          
          <h1 className="text-4xl font-black">WizWit<br/>Vault</h1>
          
          <p className="text-gray-400 max-w-xs mx-auto">
            Securely access your accumulated knowledge assets and completed assignments.
          </p>

          <div className="space-y-3 max-w-sm mx-auto w-full">
            <Button variant="primary" fullWidth className="!bg-neon/90 hover:!bg-neon">
              <span className="font-bold text-black flex items-center gap-2">
                 <span className="font-bold text-lg">G</span> Continue with Google
              </span>
            </Button>
            
            <Button variant="outline" fullWidth>
               <Fingerprint size={18} /> Sign in with a Passkey
            </Button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-800"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-2 bg-background text-gray-500 text-xs">OR</span>
              </div>
            </div>

             <div className="text-gray-500 text-sm font-medium hover:text-neon cursor-pointer transition-colors">
               Login with Email
             </div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="bg-background text-white min-h-screen flex flex-col font-sans selection:bg-neon selection:text-black">
      {/* Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden max-w-md mx-auto w-full shadow-2xl relative">
        
        {currentView === AppView.WELCOME && renderWelcome()}
        
        {currentView === AppView.AGENT && (
          isAgentRunning ? (
            <div className="flex-1 flex flex-col h-full relative">
              <div className="absolute top-4 right-4 z-50">
                 <button onClick={handleResetAgent} className="bg-surface rounded-full p-2 hover:bg-gray-800">
                    <X size={16} />
                 </button>
              </div>
              <AgentSimulation url={urlInput} instructions={instructionInput} />
            </div>
          ) : renderAgentSetup()
        )}
        
        {currentView === AppView.VAULT && renderVault()}
        
      </div>

      {/* Navigation */}
      <BottomNav currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;