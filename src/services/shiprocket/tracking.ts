export interface TrackingLookupResponse {
  configured: boolean;
  status?: 'integration_pending' | 'found' | 'not_found';
  message?: string;
  error?: string;
  data?: unknown;
}

/**
 * Calls our Vercel serverless endpoint `/api/track` (Shiprocket).
 * Never talks to Shiprocket directly from the browser and never fabricates status.
 */
export async function lookupShipment(params: {
  awb?: string;
  orderId?: string;
}): Promise<TrackingLookupResponse> {
  const qs = new URLSearchParams();
  if (params.awb?.trim()) qs.set('awb', params.awb.trim());
  if (params.orderId?.trim()) qs.set('orderId', params.orderId.trim());

  try {
    const res = await fetch(`/api/track?${qs.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        configured: false,
        status: 'integration_pending',
        message:
          'Live Shiprocket tracking endpoint is not active in local preview. Once deployed on Vercel with Shiprocket environment variables, live updates will appear here automatically.',
      };
    }

    const body = (await res.json()) as TrackingLookupResponse;
    if (!res.ok) {
      return {
        configured: body.configured ?? false,
        status: body.status ?? 'not_found',
        message: body.message,
        error: body.error,
      };
    }
    return body;
  } catch {
    return {
      configured: false,
      status: 'integration_pending',
      message:
        'Live Shiprocket tracking is currently unavailable. Please use the tracking link shared on email/WhatsApp after dispatch, or message driPtee Studio on WhatsApp.',
    };
  }
}
