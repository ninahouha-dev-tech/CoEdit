import { useState } from 'react';
import { MessageSquare, ListFilter, Send } from 'lucide-react';
import { useDocStore } from '../store/useDocStore';
import { cn } from './ui';

export const RightSidebar = () => {
  const [activeTab, setActiveTab] = useState<'logs' | 'chat'>('logs');
  const { logs, messages, addMessage } = useDocStore();
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    addMessage({ userId: 'local', text: input });
    setInput('');
  };

  return (
    <aside className="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-[calc(100vh-3.5rem)] hidden xl:flex">
      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('logs')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors',
            activeTab === 'logs' ? 'text-accent border-b-2 border-accent' : 'text-slate-400 hover:text-slate-600'
          )}
        >
          <ListFilter className="w-4 h-4" />
          Logs
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-colors',
            activeTab === 'chat' ? 'text-accent border-b-2 border-accent' : 'text-slate-400 hover:text-slate-600'
          )}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'logs' ? (
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="text-[11px] leading-relaxed border-l-2 border-slate-100 dark:border-slate-800 pl-3 py-1">
                <span className="font-bold text-accent">{log.userName}</span>
                <span className="text-slate-500 dark:text-slate-400 ml-1.5">{log.action}</span>
                <div className="text-[9px] text-slate-300 dark:text-slate-600 mt-1 uppercase">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-full gap-4">
            <div className="flex-1 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex flex-col gap-1",
                    msg.userId === 'local' ? "items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "max-w-[85%] px-3 py-2 rounded-2xl text-xs",
                    msg.userId === 'local' 
                      ? "bg-accent text-white rounded-tr-none" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-accent"
              />
              <button 
                onClick={handleSend}
                className="p-2 bg-accent text-white rounded-lg hover:bg-accent/90"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
