import type { Metadata } from 'next';
import { ProfilePricing } from '../components/ProfilePricing';
import { profileMetadata } from '../../../lib/profile-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('pricing');
}

export default function PricingPage() {
  return <ProfilePricing />;
}
