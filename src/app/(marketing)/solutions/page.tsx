import type { Metadata } from 'next';
import { ProfileSolutions } from '../components/ProfileSolutions';
import { profileMetadata } from '../../../lib/profile-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return profileMetadata('solutions');
}

export default function SolutionsPage() {
  return <ProfileSolutions />;
}
