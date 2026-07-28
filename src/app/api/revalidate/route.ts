import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyRevalidateSignature } from '@/lib/preview-token';
import { WEBSITE_OFFERING_PROFILES } from '@/lib/profiles';

/**
 * Secure cache-revalidation webhook, called by the RehabSync API after a profile publication,
 * rollback or strategy change.
 *
 * Protected by an HMAC over `trigger.timestamp` plus a five-minute freshness window, so it cannot be
 * triggered by an unauthenticated caller and a captured request cannot be replayed later. Without a
 * valid signature it returns 404 rather than 401, so the endpoint's existence is not advertised.
 *
 * It revalidates the config fetch tag AND every public route in every profile, which is what stops
 * stale full-mode copy or metadata surviving a switch to off or partial.
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { trigger?: string } | null;
  const trigger = body?.trigger?.trim() || 'manual';

  const valid = verifyRevalidateSignature({
    trigger,
    timestamp: request.headers.get('x-rehabsync-timestamp'),
    signature: request.headers.get('x-rehabsync-signature'),
  });
  if (!valid) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Invalidate the configuration fetch first, so the route rebuilds resolve the NEW profile.
  revalidateTag('website-config');

  // Every route any profile publishes, so a route present in one profile and absent from another is
  // still refreshed rather than left serving cached content from the previous offering.
  const paths = new Set<string>(['/']);
  for (const profile of Object.values(WEBSITE_OFFERING_PROFILES)) {
    for (const route of profile.routes) {
      paths.add(route.path ? `/${route.path}` : '/');
    }
  }
  // SEO surfaces derive from the profile too.
  paths.add('/sitemap.xml');
  paths.add('/robots.txt');
  paths.add('/llms.txt');

  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json(
    { revalidated: true, trigger, paths: [...paths].sort(), at: new Date().toISOString() },
    { headers: { 'cache-control': 'no-store' } },
  );
}
