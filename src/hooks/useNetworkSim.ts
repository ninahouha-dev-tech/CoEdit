import { useCallback } from 'react';
import { useDocStore } from '../store/useDocStore';
import { useNotification } from '../components/NotificationProvider';

export const useNetworkSim = () => {
  const { setSyncing, setConnectivity, incrementLoss, addLog } = useDocStore();
  const { notify } = useNotification();

  const simulateAction = useCallback(async (action: () => void, description: string) => {
    const latency = Math.floor(Math.random() * 1400) + 100; // 100ms to 1500ms
    const isLoss = Math.random() < 0.01; // 1% packet loss

    setSyncing(true);
    
    // Connectivity status based on latency
    const status = latency > 1000 ? 'OFFLINE' : latency > 500 ? 'DEGRADED' : 'STABLE';
    setConnectivity(latency, status);

    if (isLoss) {
      setTimeout(() => {
        incrementLoss();
        setSyncing(false);
        addLog({ 
          action: `Packet Loss: ${description} failed to sync`, 
          userId: 'network', 
          userName: 'Network' 
        });
        notify('error', `Network Error: Sync failed during ${description}`);
      }, latency);
      return;
    }

    // Success path
    setTimeout(() => {
      action();
      setSyncing(false);
    }, latency);
  }, [setSyncing, setConnectivity, incrementLoss, addLog, notify]);

  return { simulateAction };
};
