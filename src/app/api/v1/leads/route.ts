import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const apiUrl = process.env['REHABSYNC_API_URL']?.trim().replace(/\/+$/, '');
  if (!apiUrl) {
    return NextResponse.json({ message: 'Demo requests are temporarily unavailable.' }, { status: 503 });
  }

  const body = await request.text();
  const response = await fetch(`${apiUrl}/api/v1/leads`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
    cache: 'no-store',
  });

  return new NextResponse(await response.text(), {
    status: response.status,
    headers: { 'content-type': response.headers.get('content-type') || 'application/json' },
  });
}
