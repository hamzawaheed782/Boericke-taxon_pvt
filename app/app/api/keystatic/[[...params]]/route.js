import { makeRouteHandler } from '@keystatic/next/route-handler';
import keystaticConfig from '../../../../keystatic.config';
import { getSession } from '../../../lib/getSession';

export const dynamic = 'force-dynamic';

const handler = makeRouteHandler({ config: keystaticConfig });

// Layer 3: even if middleware were bypassed, Keystatic's API refuses requests without a valid admin session.
async function guarded(method, request, context) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  return method(request, context);
}

export const GET = (request, context) => guarded(handler.GET, request, context);
export const POST = (request, context) => guarded(handler.POST, request, context);
