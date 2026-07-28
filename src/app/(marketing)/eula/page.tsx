import type { Metadata } from 'next';
import { profileMetadata } from '../../../lib/profile-metadata';
import { requirePublishedRoute } from '../../../lib/route-guard';
import { EulaDocument } from '@/components/EulaDocument';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('eula');
}

export default async function EulaPage() {
  // 404 when the published offering profile does not include this page.
  await requirePublishedRoute('eula');
  return (
    <main style={{ background: '#f8fafc', padding: '3.5rem 1.5rem' }}>
      <div
        style={{
          maxWidth: 880,
          margin: '0 auto',
          background: '#fff',
          borderRadius: 16,
          padding: 'clamp(1.5rem, 4vw, 3rem)',
          boxShadow: '0 1px 3px rgba(15,23,42,.08)',
        }}
      >
        <EulaDocument />
      </div>
    </main>
  );
}
