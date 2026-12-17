'use client';

import { useEffect } from 'react';
import { PageHeader } from '@/components/layout/page-header';

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    // Send this to an error reporting service once there is one.
    console.error(error);
  }, [error]);

  return (
    <>
      <PageHeader title="We couldn’t load this page">
        This is a problem on our side, not yours. Your finished steps are safe on this device.
      </PageHeader>
      <button
        type="button"
        onClick={() => retry()}
        className="min-h-11 rounded-full bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-navy-deep"
      >
        Try again
      </button>
    </>
  );
}
