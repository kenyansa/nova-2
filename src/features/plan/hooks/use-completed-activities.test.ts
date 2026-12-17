import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useCompletedActivities } from './use-completed-activities';

const STORAGE_KEY = 'quest.completed-activities';

describe('useCompletedActivities', () => {
  it('marks an activity as done, remembers it, and undoes it', () => {
    const { result } = renderHook(() => useCompletedActivities());

    act(() => result.current.toggleActivity('a'));
    expect(result.current.completedIds.has('a')).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('["a"]');

    act(() => result.current.toggleActivity('a'));
    expect(result.current.completedIds.has('a')).toBe(false);
  });

  it.each(['not json', '{"a":1}', 'null'])('ignores a damaged stored value: %s', (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);

    const { result } = renderHook(() => useCompletedActivities());

    expect(result.current.completedIds.size).toBe(0);
  });

  it('keeps working when storage is blocked', () => {
    const blocked = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);

    const { result } = renderHook(() => useCompletedActivities());
    act(() => result.current.toggleActivity('a'));
    expect(result.current.completedIds.has('a')).toBe(true);

    get.mockRestore();
    set.mockRestore();
  });
});
