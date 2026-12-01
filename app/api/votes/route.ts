import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from '@/lib/session';
import { callAppsScript } from '@/lib/apps-script';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { status: 'unauthorized', message: 'Authentication required.' },
      { status: 401 }
    );
  }

  const result = await callAppsScript({
    action: 'GET_RECORDS',
    operatorName: session.operatorName,
  });

  if (result.status === 'unauthorized') {
    return NextResponse.json(
      { status: 'unauthorized', message: result.message || 'Unauthorized' },
      { status: 401 }
    );
  }

  if (result.status === 'rate_limited') {
    return NextResponse.json(
      { status: 'rate_limited', message: result.message || 'Too many requests.' },
      { status: 429 }
    );
  }

  if (result.status !== 'success' || !Array.isArray(result.rows)) {
    return NextResponse.json(
      { status: 'error', message: result.message || 'Failed to sync voter records.' },
      { status: 502 }
    );
  }

  return NextResponse.json(result.rows, {
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  });
}

export async function POST(request: NextRequest) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { status: 'unauthorized', message: 'Authentication required.' },
      { status: 401 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const rowIndex = Number(body.rowIndex);
  if (!Number.isInteger(rowIndex) || rowIndex < 2 || rowIndex > 100000) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid rowIndex.' },
      { status: 400 }
    );
  }

  const action = body.action === 'MARK_SENT' || body.action === 'CLEAR_SENT' ? body.action : null;
  if (!action) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid update action.' },
      { status: 400 }
    );
  }

  const nameCheck = typeof body.nameCheck === 'string' ? body.nameCheck.trim().slice(0, 120) : '';
  const phoneCheck = typeof body.phoneCheck === 'string' ? body.phoneCheck.trim().slice(0, 40) : '';
  if (!nameCheck && !phoneCheck) {
    return NextResponse.json(
      { status: 'error', message: 'Row verification fields missing.' },
      { status: 400 }
    );
  }

  const isMarkSent = action === 'MARK_SENT';
  const rawSentBy = typeof body.sentBy === 'string' ? body.sentBy.trim() : session.operatorName;
  const sentBy = isMarkSent
    ? (rawSentBy || session.operatorName || 'Team').replace(/[\r\n\t]/g, ' ').slice(0, 60)
    : '';
  const dmSentValue = isMarkSent ? 'YES' : '';

  const result = await callAppsScript({
    action,
    rowIndex,
    nameCheck,
    phoneCheck,
    sentBy,
    dmSentValue,
    operatorName: session.operatorName,
  });

  if (result.status === 'unauthorized') {
    return NextResponse.json(
      { status: 'unauthorized', message: result.message || 'Unauthorized' },
      { status: 401 }
    );
  }

  if (result.status === 'conflict') {
    return NextResponse.json(
      { status: 'conflict', message: result.message || 'Row mismatch detected. Please refresh.' },
      { status: 409 }
    );
  }

  if (result.status !== 'success') {
    return NextResponse.json(
      { status: 'error', message: result.message || 'Sheet update failed.' },
      { status: 502 }
    );
  }

  return NextResponse.json({
    status: 'success',
    rowIndex,
    action,
  });
}
