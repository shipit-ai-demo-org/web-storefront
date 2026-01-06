/**
 * Thin HTTP client for CargoCloud backend services.
 *
 * - orders-api: shipment booking and tracking
 *   https://github.com/shipit-ai-demo-org/orders-api
 */

const ORDERS_API_URL =
  process.env.ORDERS_API_URL ?? 'https://orders.internal.cargocloud.dev';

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

async function request<T>(baseUrl: string, path: string): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 30 },
  });
  if (!res.ok) {
    throw new Error(`Request to ${path} failed with ${res.status}`);
  }
  return (await res.json()) as T;
}

export function getShipment(id: string): Promise<Shipment> {
  return request<Shipment>(ORDERS_API_URL, `/v1/shipments/${encodeURIComponent(id)}`);
}
