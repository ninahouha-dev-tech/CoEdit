import { Users, Activity, Keyboard } from 'lucide-react';
import { useDocStore } from '../store/useDocStore';
import { Avatar } from './ui';

export const LeftSidebar = () => {
  const collaborators = useDocStore((state) => state.collaborators);

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col h-[calc(100vh-3.5rem)] hidden lg:flex">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <Users className="w-3.5 h-3.5" />
          Collaborators
        </h2>
        <span className="bg-slate-200 dark:bg-slate-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
          {collaborators.length + 1}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Local User */}
        <div className="flex items-center gap-3 p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
          <Avatar name="Me" color="#6366f1" className="w-8 h-8 text-[10px]" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">You (Host)</p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Active
            </div>
          </div>
        </div>

        {/* Guest Users */}
        {collaborators.map((user) => {
          const opCount = useDocStore.getState().logs.filter(l => l.userId === user.id).length;
          return (
            <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <Avatar name={user.name} color={user.color} className="w-8 h-8 text-[10px]" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <Keyboard className="w-3 h-3 animate-bounce" />
                  Typing...
                </div>
              </div>
              <div className="text-[10px] font-bold text-slate-400 group-hover:text-accent" title="Operation count">
                {opCount > 0 ? opCount : Math.floor(Math.random() * 5)}
              </div>
            </div>
          );
        })}
        
        {collaborators.length === 0 && (
          <p className="text-xs text-center text-slate-400 mt-8 italic">
            Waiting for collaborators...
          </p>
        )}
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2">
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            System Health
          </span>
          <span className="text-emerald-500">Optimal</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full w-[85%]" />
        </div>
      </div>
    </aside>
  );
};
