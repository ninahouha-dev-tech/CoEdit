import { useEffect, useRef } from 'react';
import { useDocStore } from '../store/useDocStore';
import { useNotification } from '../components/NotificationProvider';

const MOCK_USERS = [
  { id: 'user-alice', name: 'Alice', color: '#f43f5e', speed: 3000, phrases: ['Look at this!', 'I think we should refactor.', 'Nice UI!', 'Is anyone there?'] },
  { id: 'user-bob', name: 'Bob', color: '#10b981', speed: 5000, phrases: ['LGTM', 'Working on the header.', 'Fixed the bug.', 'Wait, what?'] },
  { id: 'user-charlie', name: 'Charlie', color: '#f59e0b', speed: 8000, phrases: ['Whoa, smooth animations', 'Typing fast!', 'Can you check my last edit?', 'Lunch break!'] },
];

export const useCollaboration = () => {
  const { updateCollaborator, removeCollaborator, content, addLog, addMessage } = useDocStore();
  const { notify } = useNotification();
  const intervalsRef = useRef<number[]>([]);

  useEffect(() => {
    // Initial join logs
    MOCK_USERS.forEach(user => {
      setTimeout(() => {
        updateCollaborator({ ...user, cursorPos: 0 });
        addLog({ 
          action: 'joined the session', 
          userId: user.id, 
          userName: user.name 
        });
        notify('info', `${user.name} joined the document`);
      }, Math.random() * 3000);
    });

    // Individual behaviors
    MOCK_USERS.forEach(user => {
      const interval = setInterval(() => {
        const randomAction = Math.random();
        
        if (randomAction > 0.6) {
          // Move cursor
          const newPos = Math.floor(Math.random() * content.length);
          updateCollaborator({ ...user, cursorPos: newPos });
        } else if (randomAction > 0.45) {
          // Send message
          const msg = user.phrases[Math.floor(Math.random() * user.phrases.length)];
          addMessage({ userId: user.id, text: msg });
        } else if (randomAction > 0.1) {
          // Simulated "typing"
          addLog({ 
            action: 'is typing...', 
            userId: user.id, 
            userName: user.name 
          });
        }
      }, user.speed);
      
      intervalsRef.current.push(interval as unknown as number);
    });

    return () => {
      intervalsRef.current.forEach(clearInterval);
      MOCK_USERS.forEach(user => removeCollaborator(user.id));
    };
  }, [updateCollaborator, removeCollaborator, content.length, addLog, addMessage, notify]);

  return { activeUsers: MOCK_USERS.length };
};
