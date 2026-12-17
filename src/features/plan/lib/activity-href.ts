import type { Route } from 'next';

/** Opens the plan at this activity. `ActivityList` reads the hash. */
export function getActivityHref(id: string): Route {
  return `/plan#${id}` as Route;
}
