import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('demo');
}

export default async function DemoLayout({ children }: { children: React.ReactNode }) {
  // 404 when the published offering profile does not include this page. Enforced in the layout
  // because the page itself is a client component.
  await requirePublishedRoute('demo');
  return <>{children}</>;
}
