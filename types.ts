export enum AppView {
  WELCOME = 'WELCOME',
  AGENT = 'AGENT',
  VAULT = 'VAULT'
}

export enum AgentStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  EXECUTING = 'EXECUTING',
  PAUSED = 'PAUSED',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface AgentStep {
  id: string;
  description: string;
  actionType: 'NAVIGATE' | 'CLICK' | 'TYPE' | 'SOLVE_AI' | 'UPLOAD' | 'WAIT';
  status: 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'FAILED';
  details?: string;
}

export interface LogEntry {
  timestamp: Date;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'AGENT';
}