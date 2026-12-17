import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { ButtonLink } from '@/components/ui/button-link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageHeader title="We can’t find that page">
        The link may be old or mistyped. Your readiness and your plan are still here.
      </PageHeader>
      <ButtonLink href="/">Go to your readiness</ButtonLink>
    </>
  );
}
