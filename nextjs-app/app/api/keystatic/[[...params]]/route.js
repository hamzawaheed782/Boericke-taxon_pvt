import { NextResponse } from 'next/server';
import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../keystatic.config';
import { isAdmin } from '../../../lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const handler = makeRouteHandler({ config });

async function guarded(method, request, context) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return handler[method](request, context);
}

export const GET = (request, context) => guarded('GET', request, context);
export const POST = (request, context) => guarded('POST', request, context);
