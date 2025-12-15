import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'CargoCloud — Ship parcels anywhere',
    template: '%s | CargoCloud',
  },
  description:
    'Browse rates, book and track parcel shipments with CargoCloud.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a href="/" className="logo">
            CargoCloud
          </a>
          <nav>
            <a href="/#rates">Rates</a>
            <a href="/#book">Book</a>
            <a href="/tracking/demo">Track</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} CargoCloud Logistics, Inc.</p>
        </footer>
      </body>
    </html>
  );
}
