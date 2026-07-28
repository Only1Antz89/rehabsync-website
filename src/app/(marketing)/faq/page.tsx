import type { Metadata } from 'next';
import { ProfileFaq } from '../components/ProfileFaq';
import { profileMetadata } from '../../../lib/profile-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('faq');
}

export default function FaqPage() {
  return <ProfileFaq />;
}
