import type { Metadata } from 'next';
import { EulaDocument } from '@/components/EulaDocument';

export const metadata: Metadata = {
  title: 'End User Licence Agreement — RehabSync',
};

export default function EulaPage() {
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
