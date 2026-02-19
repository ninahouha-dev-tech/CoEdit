import { describe, it, expect, beforeEach } from 'vitest';
import { useDocStore } from './useDocStore';

describe('useDocStore', () => {
  beforeEach(() => {
    useDocStore.setState({
      content: '# Initial',
      history: { past: [], present: '# Initial', future: [] }
    });
  });

  it('should update content and store history', () => {
    const store = useDocStore.getState();
    store.updateContent('# New Content');

    const updated = useDocStore.getState();
    expect(updated.content).toBe('# New Content');
    expect(updated.history.past).toContain('# Initial');
  });

  it('should undo content changes', () => {
    const store = useDocStore.getState();
    store.updateContent('# Change 1');
    store.undo();

    const updated = useDocStore.getState();
    expect(updated.content).toBe('# Initial');
    expect(updated.history.future).toContain('# Change 1');
  });
});
