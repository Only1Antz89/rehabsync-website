import type { MetadataRoute } from 'next';
import { SITE_NAME, SITE_DESCRIPTION } from '../lib/site';

// Web app manifest (/manifest.webmanifest). Improves installability and mobile
// search presentation.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — AI-Powered Physiotherapy Platform`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0f18',
    theme_color: '#0d9488',
    categories: ['health', 'medical', 'productivity', 'business'],
    icons: [
      { src: '/favicon.png', sizes: '64x64', type: 'image/png', purpose: 'any' },
    ],
  };
}
