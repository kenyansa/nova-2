import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/montserrat/wght.css';
import '@/styles/globals.css';
import { AppShell } from '@/components/layout/app-shell';
import { RegisterServiceWorker } from '@/components/pwa/register-service-worker';
import { getReadiness } from '@/features/readiness/services/get-readiness';

export const metadata: Metadata = {
  title: { default: 'Your readiness | Quest', template: '%s | Quest' },
  description: 'See how ready you are for life after school, and what to do next.',
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  viewportFit: 'cover',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { learner } = await getReadiness();

  return (
    <html lang="en-KE" data-scroll-behavior="smooth">
      <body>
        <AppShell learner={learner}>{children}</AppShell>
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
