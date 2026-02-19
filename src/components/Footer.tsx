import { Terminal, Cpu, Zap, Wifi } from 'lucide-react';
import { useDocStore } from '../store/useDocStore';

export const Footer = () => {
  const { content, latency, isSyncing } = useDocStore();
  const docSize = (new Blob([content]).size / 1024).toFixed(2);

  return (
    <footer className="h-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-mono sticky bottom-0 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3 h-3" />
          <span>CONSOLE: READY</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-800 pl-4">
          <Cpu className="w-3 h-3" />
          <span>SIZE: {docSize} KB</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
          <Wifi className="w-3 h-3 text-accent" />
          <span>LATENCY: {latency}ms</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-800 pl-4">
          <Zap className="w-3 h-3 text-amber-500" />
          <span>MODE: {isSyncing ? 'DELTA-SYNC' : 'IDLE'}</span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-slate-800 pl-4">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>UTF-8</span>
        </div>
      </div>
    </footer>
  );
};
