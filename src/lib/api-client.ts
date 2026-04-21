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

async function request<T>(baseUrl: string, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...init?.headers },
    next: { revalidate: 30 },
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
  });
}
