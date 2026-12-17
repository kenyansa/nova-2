'use client';

import { useEffect } from 'react';
import { useCompletedActivities } from '../hooks/use-completed-activities';
import type { Activity } from '../types';
import { ActivityItem } from './activity-item';

type ActivityListProps = {
  activities: readonly Activity[];
  skillNames: Record<string, string>;
};

/** Opens the activity named in the URL hash, so links can point at one step. */
function openLinkedActivity() {
  const target = document.getElementById(window.location.hash.slice(1));

  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView({ block: 'center' });
  }
}

export function ActivityList({ activities, skillNames }: ActivityListProps) {
  const { completedIds, toggleActivity } = useCompletedActivities();

  useEffect(() => {
    openLinkedActivity();
    window.addEventListener('hashchange', openLinkedActivity);

    return () => window.removeEventListener('hashchange', openLinkedActivity);
  }, []);

  return (
    <ul className="space-y-3">
      {activities.map((activity) => (
        <ActivityItem
          key={activity.id}
          activity={activity}
          skillName={skillNames[activity.skillId] ?? ''}
          isDone={completedIds.has(activity.id)}
          onToggle={toggleActivity}
        />
      ))}
    </ul>
  );
}
