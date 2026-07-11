import type { Metadata } from 'next';
import HomeExperience from './components/HomeExperience';
import { JsonLd, softwareApplicationSchema } from '../../lib/structured-data';
import { SITE_URL } from '../../lib/site';

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function HomePage() {
  return (
    <>
      {/* Product structured data — helps Google + AI engines describe RehabSync. */}
      <JsonLd data={softwareApplicationSchema} />
      <HomeExperience />
    </>
  );
}
