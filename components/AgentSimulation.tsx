import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, ExternalLink, Terminal, CheckCircle, Loader2, AlertTriangle, Cpu } from 'lucide-react';
import { AgentStatus, AgentStep, LogEntry } from '../types';
import { planAgentExecution, generateAssignmentContent } from '../services/geminiService';
import { Button } from './Button';

interface AgentSimulationProps {
  url: string;
  instructions: string;
}

export const AgentSimulation: React.FC<AgentSimulationProps> = ({ url, instructions }) => {
  const [status, setStatus] = useState<AgentStatus>(AgentStatus.ANALYZING);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);
  const [simulatedBrowserContent, setSimulatedBrowserContent] = useState<string>('Connecting to remote environment...');
  
  const logContainerRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string, type: LogEntry['type'] = 'INFO') => {
    setLogs(prev => [...prev, { timestamp: new Date(), message, type }]);
  };

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Initial Planning
  useEffect(() => {
    let mounted = true;
    const init = async () => {
      addLog(`Connecting to ${url}...`, 'INFO');
      
      try {
        const plan = await planAgentExecution(url, instructions);
        if (mounted) {
          setSteps(plan);
          setStatus(AgentStatus.EXECUTING);
          setCurrentStepIndex(0);
          addLog('Agent plan generated successfully.', 'SUCCESS');
        }
      } catch (e) {
        if (mounted) {
          setStatus(AgentStatus.ERROR);
          addLog('Failed to generate agent plan.', 'ERROR');
        }
      }
    };
    init();
    return () => { mounted = false; };
  }, [url, instructions]);

  // Execution Loop
  useEffect(() => {
    if (status !== AgentStatus.EXECUTING || currentStepIndex < 0 || currentStepIndex >= steps.length) {
      if (status === AgentStatus.EXECUTING && steps.length > 0 && currentStepIndex >= steps.length) {
        setStatus(AgentStatus.COMPLETED);
        addLog('All tasks completed successfully.', 'SUCCESS');
      }
      return;
    }

    const currentStep = steps[currentStepIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    const executeStep = async () => {
      // Mark current step in progress
      setSteps(prev => prev.map((s, i) => i === currentStepIndex ? { ...s, status: 'IN_PROGRESS' } : s));
      addLog(`Executing: ${currentStep.description}`, 'AGENT');
      setSimulatedBrowserContent(`[BROWSER VIEW]\n> ${currentStep.description}...\n\nProcessing...`);

      // Simulate specific actions with varying delays and logic
      const delay = Math.random() * 2000 + 1500; // 1.5s - 3.5s delay

      if (currentStep.actionType === 'SOLVE_AI') {
        setSimulatedBrowserContent(`[AI REASONING ENGINE]\nAnalyzing academic requirement...\nGenerating response...`);
        const content = await generateAssignmentContent(currentStep.details || instructions);
        setSimulatedBrowserContent(`[BROWSER VIEW]\nTyping generated content:\n"${content.substring(0, 50)}..."`);
        addLog(`Generated content: ${content.substring(0, 30)}...`, 'SUCCESS');
      } else if (currentStep.actionType === 'UPLOAD') {
         setSimulatedBrowserContent(`[FILE SYSTEM]\nSelecting file for upload...\nVerifying integrity...`);
      }

      timeoutId = setTimeout(() => {
        setSteps(prev => prev.map((s, i) => i === currentStepIndex ? { ...s, status: 'DONE' } : s));
        setCurrentStepIndex(prev => prev + 1);
      }, delay);
    };

    executeStep();

    return () => clearTimeout(timeoutId);
  }, [currentStepIndex, status, steps.length]); // Intentionally removed steps from dependency to avoid loop, relying on index

  const togglePause = () => {
    if (status === AgentStatus.EXECUTING) {
      setStatus(AgentStatus.PAUSED);
      addLog('User paused execution. Agent waiting.', 'WARNING');
    } else if (status === AgentStatus.PAUSED) {
      setStatus(AgentStatus.EXECUTING);
      addLog('Resuming execution.', 'INFO');
    }
  };

  return (
    <div className="flex flex-col h-full bg-black text-white p-4 gap-4 animate-fade-in">
      {/* Header / Control Panel */}
      <div className="flex items-center justify-between bg-surface p-4 rounded-2xl border border-gray-800">
        <div>
           <div className="flex items-center gap-2 mb-1">
             <div className={`w-2 h-2 rounded-full ${status === AgentStatus.EXECUTING ? 'bg-neon animate-pulse' : 'bg-gray-500'}`}></div>
             <h2 className="font-bold text-lg">Agent Active</h2>
           </div>
           <p className="text-xs text-gray-400 font-mono truncate max-w-[200px]">{url}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={togglePause}
            className="p-3 bg-surfaceHighlight rounded-xl hover:bg-gray-700 transition-colors"
          >
            {status === AgentStatus.PAUSED ? <Play size={20} className="text-neon" /> : <Pause size={20} className="text-white" />}
          </button>
          <button 
            onClick={() => setStatus(AgentStatus.ERROR)} // Hard stop simulation
            className="p-3 bg-red-900/20 rounded-xl hover:bg-red-900/40 transition-colors"
          >
            <Square size={20} className="text-red-400" />
          </button>
        </div>
      </div>

      {/* Main Split View: Browser Sim + Steps */}
      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        
        {/* Browser Simulation Window */}
        <div className="relative flex-1 bg-[#0f0f0f] rounded-2xl border border-gray-800 overflow-hidden flex flex-col">
          <div className="bg-[#1a1a1a] px-4 py-2 flex items-center gap-2 border-b border-gray-800">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
            </div>
            <div className="flex-1 bg-black/50 rounded-md px-3 py-1 text-[10px] text-gray-500 font-mono text-center flex items-center justify-center gap-1">
               <ExternalLink size={10} />
               {url}
            </div>
          </div>
          <div className="flex-1 p-6 font-mono text-sm text-green-400/80 relative">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
             <div className="whitespace-pre-wrap">{simulatedBrowserContent}</div>
             
             {/* Overlay for Intervention */}
             {status === AgentStatus.PAUSED && (
               <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                 <AlertTriangle size={48} className="text-yellow-400 mb-4" />
                 <h3 className="text-xl font-bold mb-2">Intervention Mode</h3>
                 <p className="text-gray-400 text-sm mb-6">The agent is paused. You have manual control.</p>
                 <Button onClick={togglePause}>Return Control to Agent</Button>
               </div>
             )}
          </div>
        </div>

        {/* Action Log / Steps */}
        <div className="h-48 bg-surface rounded-2xl border border-gray-800 p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-800">
            <Terminal size={14} className="text-gray-500" />
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">System Logs</span>
          </div>
          <div ref={logContainerRef} className="flex-1 overflow-y-auto font-mono text-xs space-y-2">
            {logs.map((log, i) => (
              <div key={i} className={`flex gap-2 ${log.type === 'ERROR' ? 'text-red-400' : log.type === 'SUCCESS' ? 'text-green-400' : log.type === 'AGENT' ? 'text-blue-400' : 'text-gray-500'}`}>
                <span className="opacity-50">[{log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}]</span>
                <span>{log.message}</span>
              </div>
            ))}
            {status === AgentStatus.EXECUTING && (
              <div className="flex gap-2 text-neon animate-pulse">
                <span className="opacity-50">...</span>
                <span>Processing...</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};