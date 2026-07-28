import type { Metadata } from 'next';
import { ProfileFeatures } from '../components/ProfileFeatures';
import { profileMetadata } from '../../../lib/profile-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('features');
}

export default function FeaturesPage() {
  return <ProfileFeatures />;
}
