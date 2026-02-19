export interface User {
  id: string;
  name: string;
  color: string;
  cursorPos?: number;
}

export interface DocumentState {
  id: string;
  name: string;
  content: string;
  lastModified: number;
}

export interface ChatMessage {
  id: string;
  userId: string;
  text: string;
  timestamp: number;
}

export interface LogEntry {
  id: string;
  action: string;
  userId: string;
  userName: string;
  timestamp: number;
}

export type DocEventType = 'INSERT' | 'DELETE' | 'CURSOR_MOVE';

export interface DocEvent {
  id: string;
  type: DocEventType;
  userId: string;
  payload: any;
  timestamp: number;
}

export interface HistoryState {
  past: string[];
  present: string;
  future: string[];
}

export type ConnectionStatus = 'STABLE' | 'DEGRADED' | 'OFFLINE';

export interface CollaborationState {
  currentUser: User;
  collaborators: User[];
  isSyncing: boolean;
  messages: ChatMessage[];
  logs: LogEntry[];
  latency: number;
  status: ConnectionStatus;
  lossCount: number;
}
