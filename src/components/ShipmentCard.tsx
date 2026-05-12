import type { Shipment } from '@/lib/api-client';

const STATUS_LABELS: Record<Shipment['status'], string> = {
  created: 'Label created',
  picked_up: 'Picked up',
  in_transit: 'In transit',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
};

export function ShipmentCard({ shipment }: { shipment: Shipment }) {
  return (
    <article className="shipment-card">
      <header>
        <span className="tracking-number">{shipment.trackingNumber}</span>
        <span className={`status-badge status-${shipment.status}`}>
          {STATUS_LABELS[shipment.status] ?? shipment.status}
        </span>
      </header>
      <dl>
        <dt>From</dt>
        <dd>{shipment.origin}</dd>
        <dt>To</dt>
        <dd>{shipment.destination}</dd>
        <dt>Estimated delivery</dt>
        <dd>{shipment.estimatedDelivery}</dd>
      </dl>
      <ol className="event-timeline">
        {shipment.events.map((event) => (
          <li key={`${event.timestamp}-${event.location}`}>
            <time dateTime={event.timestamp}>{event.timestamp}</time>
            <span>{event.location}</span>
            <p>{event.description}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
