/**
 * Vercel Serverless Function scaffold for Shiprocket Order Tracking.
 *
 * SECURITY:
 * - Reads SHIPROCKET_EMAIL and SHIPROCKET_PASSWORD strictly from server env vars.
 * - Never exposes credentials to the browser bundle.
 * - Never fabricates tracking statuses when unconfigured.
 */
interface Req {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface Res {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (key: string, value: string) => void;
}

export default async function handler(req: Req, res: Res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const awb = typeof req.query?.awb === 'string' ? req.query.awb.trim() : '';
  const orderId = typeof req.query?.orderId === 'string' ? req.query.orderId.trim() : '';

  if (!awb && !orderId) {
    return res.status(400).json({
      configured: false,
      error: 'Please provide an AWB number or order ID.',
    });
  }

  const email = process.env.SHIPROCKET_EMAIL;
  const password = process.env.SHIPROCKET_PASSWORD;

  if (!email || !password) {
    return res.status(503).json({
      configured: false,
      status: 'integration_pending',
      message:
        'Live Shiprocket tracking is not yet connected in this environment. Use the tracking link sent to your email or WhatsApp, or contact driPtee Studio on WhatsApp for an instant status update.',
    });
  }

  try {
    // 1. Authenticate with Shiprocket API (server-side only)
    const authRes = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!authRes.ok) {
      return res.status(502).json({
        configured: true,
        error: 'Unable to authenticate with courier tracking service at this time.',
      });
    }

    const authData = (await authRes.json()) as { token?: string };
    if (!authData.token) {
      return res.status(502).json({
        configured: true,
        error: 'Invalid response from courier tracking service.',
      });
    }

    // 2. Query tracking by AWB or Order ID
    const endpoint = awb
      ? `https://apiv2.shiprocket.in/v1/external/courier/track/awb/${encodeURIComponent(awb)}`
      : `https://apiv2.shiprocket.in/v1/external/courier/track?order_id=${encodeURIComponent(orderId)}`;

    const trackRes = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${authData.token}` },
    });

    if (!trackRes.ok) {
      return res.status(404).json({
        configured: true,
        error: 'No shipment found for that tracking reference.',
      });
    }

    const trackData = await trackRes.json();
    return res.status(200).json({ configured: true, data: trackData });
  } catch {
    return res.status(500).json({
      configured: true,
      error: 'Unexpected error while reaching Shiprocket tracking service.',
    });
  }
}
