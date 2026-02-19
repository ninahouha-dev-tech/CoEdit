import React, { useCallback, useRef, memo } from 'react';
import { useDocStore } from '../store/useDocStore';
import { useCollaboration } from '../hooks/useCollaboration';
import { useNetworkSim } from '../hooks/useNetworkSim';

// Sub-component for a single collaborator cursor to maximize performance
const RemoteCursor = memo(({ user }: { user: { id: string, name: string, color: string, cursorPos?: number } }) => {
  if (user.cursorPos === undefined) return null;
  
  return (
    <div
      className="absolute w-0.5 h-6 transition-all duration-300 ease-in-out z-20 pointer-events-none"
      style={{
        backgroundColor: user.color,
        left: `${(user.cursorPos || 0) * 0.55}rem`,
        top: '1rem',
        boxShadow: `0 0 10px ${user.color}44`
      }}
    >
      <div 
        className="absolute -top-5 left-0 px-1 py-0.5 rounded text-[9px] text-white font-bold whitespace-nowrap shadow-sm"
        style={{ backgroundColor: user.color }}
      >
        {user.name}
      </div>
    </div>
  );
});

RemoteCursor.displayName = 'RemoteCursor';

// Sub-component for individual lines to prevent full gutter re-renders
const GutterLine = memo(({ num }: { num: number }) => (
  <div className="text-[11px] leading-6 text-slate-400 text-center font-mono">
    {num}
  </div>
));
GutterLine.displayName = 'GutterLine';

export const Editor: React.FC = () => {
  const { content, updateContent, collaborators, addLog } = useDocStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { simulateAction } = useNetworkSim();
  useCollaboration();

  const lines = content.split('\n');
  const lineNumbers = Array.from({ length: Math.max(lines.length, 1) }, (_, i) => i + 1);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    // We update UI immediately for local responsiveness, 
    // but the store "sync" is simulated via network hook
    updateContent(newValue, true); 
    
    simulateAction(() => {
      updateContent(newValue); // This will also update history
      addLog({ action: 'updated text', userId: 'local', userName: 'You' });
    }, 'text sync');
  }, [updateContent, simulateAction, addLog]);

  return (
    <div className="flex-1 flex overflow-hidden bg-white dark:bg-slate-900">
      {/* Line Numbers */}
      <div className="w-12 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col pt-4 select-none shrink-0 overflow-y-hidden">
        {lineNumbers.map((num) => (
          <GutterLine key={num} num={num} />
        ))}
      </div>

      {/* Editor Surface */}
      <div className="flex-1 relative overflow-hidden group h-full">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          className="w-full h-full p-4 bg-transparent resize-none outline-none font-mono text-sm leading-6 text-slate-700 dark:text-slate-300 relative z-10 overflow-y-auto"
          placeholder="Start your collaborative writing..."
          spellCheck={false}
        />
        
        {/* Collaboration Cursors Layer */}
        <div className="absolute inset-0 pointer-events-none z-0 p-4 overflow-hidden">
          {collaborators.map((user) => (
            <RemoteCursor key={user.id} user={user} />
          ))}
        </div>

        {/* Local Status & Latency indicator in Editor Zone */}
        <div className="absolute bottom-4 right-8 flex flex-col items-end gap-1 pointer-events-none z-20 transition-opacity opacity-0 group-focus-within:opacity-100">
          <div className="flex items-center gap-2 px-2 py-1 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur rounded text-[10px] font-mono text-slate-500 border border-slate-200 dark:border-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            LATENCY: {useDocStore.getState().latency}ms
          </div>
          <div className="text-[10px] font-mono text-slate-400">
            LN {lines.length}, COL {content.length}
          </div>
        </div>
      </div>
    </div>
  );
};
