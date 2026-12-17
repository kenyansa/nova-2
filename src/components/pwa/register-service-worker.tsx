'use client';

import { useEffect } from 'react';

/** Turns on offline support. Skipped in development, where caching hides changes. */
export function RegisterServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) {
      return;
    }

    // Offline support is an extra, so the app carries on if this fails.
    navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
      console.warn('Offline support is not available', error);
    });
  }, []);

  return null;
}
