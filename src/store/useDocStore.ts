import { create } from 'zustand';
import type { User, DocumentState, CollaborationState, ChatMessage, LogEntry, HistoryState, ConnectionStatus } from '../types';

interface DocStore extends DocumentState, Omit<CollaborationState, 'currentUser'> {
  // History
  history: HistoryState;
  
  // Actions
  updateName: (name: string) => void;
  updateContent: (newContent: string, skipHistory?: boolean) => void;
  undo: () => void;
  redo: () => void;
  
  updateCollaborator: (user: User) => void;
  removeCollaborator: (userId: string) => void;
  setSyncing: (isSyncing: boolean) => void;
  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  setConnectivity: (latency: number, status: ConnectionStatus) => void;
  incrementLoss: () => void;
}

export const useDocStore = create<DocStore>((set, get) => ({
  id: 'doc-1',
  name: 'Project_Design.docx',
  content: '# Hello World\nStart typing here...',
  lastModified: Date.now(),
  history: {
    past: [],
    present: '# Hello World\nStart typing here...',
    future: [],
  },
  collaborators: [],
  isSyncing: false,
  messages: [],
  logs: [
    { id: '1', action: 'System Initialized', userId: 'system', userName: 'System', timestamp: Date.now() }
  ],
  latency: 24,
  status: 'STABLE',
  lossCount: 0,

  updateName: (name) => set({ name }),
  
  updateContent: (newContent, skipHistory = false) => {
    const { history, content } = get();
    
    if (newContent === content) return;

    if (skipHistory) {
      set({ content: newContent, lastModified: Date.now() });
    } else {
      set({
        content: newContent,
        lastModified: Date.now(),
        history: {
          past: [...history.past, history.present].slice(-50),
          present: newContent,
          future: [],
        }
      });
    }
  },

  undo: () => {
    const { history } = get();
    if (history.past.length === 0) return;

    const previous = history.past[history.past.length - 1];
    const newPast = history.past.slice(0, history.past.length - 1);

    set({
      content: previous,
      history: {
        past: newPast,
        present: previous,
        future: [history.present, ...history.future].slice(0, 50),
      }
    });
  },

  redo: () => {
    const { history } = get();
    if (history.future.length === 0) return;

    const next = history.future[0];
    const newFuture = history.future.slice(1);

    set({
      content: next,
      history: {
        past: [...history.past, history.present],
        present: next,
        future: newFuture,
      }
    });
  },

  updateCollaborator: (user) =>
    set((state) => {
      const exists = state.collaborators.find((c) => c.id === user.id);
      return {
        collaborators: exists 
          ? state.collaborators.map((c) => c.id === user.id ? user : c)
          : [...state.collaborators, user]
      };
    }),

  removeCollaborator: (userId) =>
    set((state) => ({
      collaborators: state.collaborators.filter((c) => c.id !== userId),
    })),

  setSyncing: (isSyncing) => set({ isSyncing }),

  addMessage: (msg) => set((state) => ({
    messages: [...state.messages, { ...msg, id: Math.random().toString(), timestamp: Date.now() }]
  })),

  addLog: (log) => set((state) => ({
    logs: [{ ...log, id: Math.random().toString(), timestamp: Date.now() }, ...state.logs].slice(0, 50)
  })),

  setConnectivity: (latency, status) => set({ latency, status }),
  
  incrementLoss: () => set((state) => ({ lossCount: state.lossCount + 1 })),
}));
