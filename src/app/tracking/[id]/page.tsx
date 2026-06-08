import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShipment } from '@/lib/api-client';
import { ShipmentCard } from '@/components/ShipmentCard';

interface TrackingPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: TrackingPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Tracking ${id} | CargoCloud`,
    description: `Live tracking updates for CargoCloud shipment ${id}.`,
    // Tracking pages are per-shipment and should not be indexed.
    robots: { index: false, follow: false },
  };
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const { id } = await params;

  let shipment;
  try {
    shipment = await getShipment(id);
  } catch {
    notFound();
  }

  return (
    <section className="tracking-page">
      <h1>Track your shipment</h1>
      <ShipmentCard shipment={shipment} />
    </section>
  );
}
