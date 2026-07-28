import type { Metadata } from 'next';
import { ProfileHome } from './components/ProfileHome';
import { JsonLd } from '../../lib/structured-data';
import { profileMetadata } from '../../lib/profile-metadata';
import { softwareApplicationSchemaFor } from '../../lib/structured-data';
import { getWebsiteConfig } from '../../lib/website-config';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('');
}

export default async function HomePage() {
  const config = await getWebsiteConfig();
  return (
    <>
      {/* Product structured data, built from the active profile so the machine-readable feature list
          never advertises a capability the published offering does not include. */}
      <JsonLd data={softwareApplicationSchemaFor(config.content)} />
      <ProfileHome />
    </>
  );
}
