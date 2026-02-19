import { Undo2, Redo2, Menu, WifiLow, WifiOff, Wifi } from 'lucide-react';
import { useDocStore } from '../store/useDocStore';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './ui';
import { useNetworkSim } from '../hooks/useNetworkSim';

export const Header = () => {
  const { name, updateName, isSyncing, undo, redo, status, history } = useDocStore();
  const { simulateAction } = useNetworkSim();

  const handleUndo = () => {
    simulateAction(() => undo(), 'undo operation');
  };

  const handleRedo = () => {
    simulateAction(() => redo(), 'redo operation');
  };

  const StatusIcon = () => {
    if (status === 'OFFLINE') return <WifiOff className="w-3.5 h-3.5 text-red-500" />;
    if (status === 'DEGRADED') return <WifiLow className="w-3.5 h-3.5 text-amber-500" />;
    return <Wifi className="w-3.5 h-3.5 text-emerald-500" />;
  };

  return (
    <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4 flex-1">
        <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-white font-bold shrink-0">
          C
        </div>
        
        <div className="flex items-center gap-2 group max-w-md">
          <input
            value={name}
            onChange={(e) => updateName(e.target.value)}
            className="bg-transparent border-none focus:ring-1 focus:ring-accent rounded px-2 py-1 font-semibold text-slate-700 dark:text-slate-200 truncate hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-text outline-none"
          />
        </div>

        <div className="hidden sm:flex items-center gap-1 border-l border-slate-200 dark:border-slate-800 ml-2 pl-4">
          <Button 
            variant="ghost" 
            size="sm" 
            title="Undo" 
            onClick={handleUndo}
            disabled={history.past.length === 0}
          >
            <Undo2 className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            title="Redo" 
            onClick={handleRedo}
            disabled={history.future.length === 0}
          >
            <Redo2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium">
          {isSyncing ? (
            <span className="flex items-center gap-1.5 text-blue-500">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              Synchronisation...
            </span>
          ) : (
            <div className="flex items-center gap-1.5">
              <StatusIcon />
              <span className={status === 'STABLE' ? 'text-emerald-500' : 'text-slate-500'}>
                {status === 'STABLE' ? 'Connecté' : status === 'DEGRADED' ? 'Lag' : 'Déconnecté'}
              </span>
            </div>
          )}
        </div>
        
        <ThemeToggle />
        
        <Button variant="ghost" size="sm" className="lg:hidden">
          <Menu className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
};
