import 'server-only';

export interface AppsScriptResponse {
  status: 'success' | 'unauthorized' | 'rate_limited' | 'conflict' | 'error';
  message?: string;
  rows?: string[][];
  rowIndex?: number;
  action?: string;
}

function getAppsScriptConfig(): { url: string; bridgeSecret: string } {
  const url = String(process.env.APPS_SCRIPT_URL || '').trim();
  const bridgeSecret = String(process.env.APPS_SCRIPT_SECRET || '').trim();

  if (!url || !url.startsWith('https://script.google.com/')) {
    throw new Error('Server configuration error: APPS_SCRIPT_URL is missing or invalid.');
  }
  if (!bridgeSecret || bridgeSecret.length < 32) {
    throw new Error('Server configuration error: APPS_SCRIPT_SECRET is missing or too short.');
  }

  return { url, bridgeSecret };
}

export async function callAppsScript(
  payload: Record<string, unknown>,
  timeoutMs = 15000
): Promise<AppsScriptResponse> {
  const { url, bridgeSecret } = getAppsScriptConfig();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        bridgeSecret,
      }),
      cache: 'no-store',
      redirect: 'follow',
      signal: controller.signal,
    });

    const text = await res.text();
    let parsed: AppsScriptResponse;

    try {
      parsed = JSON.parse(text) as AppsScriptResponse;
    } catch {
      return {
        status: 'error',
        message: 'Upstream returned an unexpected response.',
      };
    }

    if (!parsed || typeof parsed.status !== 'string') {
      return {
        status: 'error',
        message: 'Invalid upstream payload structure.',
      };
    }

    return parsed;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        status: 'error',
        message: 'Upstream request timed out.',
      };
    }
    return {
      status: 'error',
      message: 'Failed to reach data service.',
    };
  } finally {
    clearTimeout(timer);
  }
}