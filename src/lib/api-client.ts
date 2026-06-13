/**
 * Thin HTTP client for CargoCloud backend services.
 *
 * - orders-api: shipment booking and tracking
 *   https://github.com/shipit-ai-demo-org/orders-api
 * - shipping-rates-service: rate quotes by lane and weight
 *   https://github.com/shipit-ai-demo-org/shipping-rates-service
 */

const ORDERS_API_URL =
  process.env.ORDERS_API_URL ?? 'https://orders.internal.cargocloud.dev';
const RATES_API_URL =
  process.env.RATES_API_URL ?? 'https://rates.internal.cargocloud.dev';

/** Default cache window for shipment lookups and other slow-moving data. */
const DEFAULT_REVALIDATE_SECONDS = 30;

/**
 * Rate quotes move with carrier surcharges and fuel indexes, so they get a
 * much shorter window than shipment data. Tune via env without a deploy;
 * set to 0 to disable caching entirely.
 */
const RATE_QUOTE_REVALIDATE_SECONDS = Number(
  process.env.RATE_QUOTE_REVALIDATE_SECONDS ?? 10,
);

export interface Shipment {
  id: string;
  trackingNumber: string;
  status: 'created' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered';
  origin: string;
  destination: string;
  estimatedDelivery: string;
  events: ShipmentEvent[];
}

export interface ShipmentEvent {
  timestamp: string;
  location: string;
  description: string;
}

export interface RateQuote {
  carrier: string;
  service: string;
  amount: number;
  currency: string;
  transitDays: number;
}

export interface RateQuoteRequest {
  originPostalCode: string;
  destinationPostalCode: string;
  weightKg: number;
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly path: string,
    message?: string,
  ) {
    super(message ?? `Request to ${path} failed with ${status}`);
    this.name = 'ApiError';
  }
}

interface RequestOptions extends RequestInit {
  /** Seconds before Next.js revalidates the cached response; 0 = no-store. */
  revalidate?: number;
}

async function request<T>(baseUrl: string, path: string, init?: RequestOptions): Promise<T> {
  const { revalidate = DEFAULT_REVALIDATE_SECONDS, ...rest } = init ?? {};
  const res = await fetch(`${baseUrl}${path}`, {
    ...rest,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...rest.headers },
    ...(revalidate > 0 ? { next: { revalidate } } : { cache: 'no-store' as const }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new ApiError(res.status, path, body || undefined);
  }
  return (await res.json()) as T;
}

export function getShipment(id: string): Promise<Shipment> {
  return request<Shipment>(ORDERS_API_URL, `/v1/shipments/${encodeURIComponent(id)}`);
}

export function getRateQuotes(body: RateQuoteRequest): Promise<RateQuote[]> {
  return request<RateQuote[]>(RATES_API_URL, '/v1/quotes', {
    method: 'POST',
    body: JSON.stringify(body),
    revalidate: RATE_QUOTE_REVALIDATE_SECONDS,
  });
}
