// Proxies the contact form to Laravel, so the browser never needs CORS or the API address.
const API = (process.env.API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return Response.json({ message: 'Invalid request.' }, { status: 400 }); }
  try {
    const res = await fetch(API + '/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Forwarded-For': req.headers.get('x-forwarded-for') ?? '' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    const data = await res.json().catch(() => ({}));
    return Response.json(data, { status: res.status });
  } catch {
    return Response.json({ message: 'The studio inbox is unreachable right now. Please email us instead.' }, { status: 502 });
  }
}
