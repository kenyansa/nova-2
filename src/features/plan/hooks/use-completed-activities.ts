'use client';

import { useSyncExternalStore } from 'react';
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
  toggleActivity,
} from '../lib/completed-activities-store';

/** The steps this learner has marked as done on this device. */
export function useCompletedActivities() {
  const completedIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return { completedIds, toggleActivity };
}
