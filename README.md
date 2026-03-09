# web-storefront

CargoCloud customer storefront — browse rates, book and track parcel shipments. Built with Next.js 15 (App Router) and TypeScript.

This is the primary customer-facing web property at CargoCloud (tier-1). Customers use it to get rate quotes, book pickups and follow their parcels door to door.

## Role at CargoCloud

- Fetches shipment and booking data from [`orders-api`](https://github.com/shipit-ai-demo-org/orders-api)
- Pulls live rate quotes from [`shipping-rates-service`](https://github.com/shipit-ai-demo-org/shipping-rates-service)
- Customer notifications (booking confirmations, delivery updates) are sent by [`notifications-service`](https://github.com/shipit-ai-demo-org/notifications-service)
- Infrastructure is managed in [`infra-terraform`](https://github.com/shipit-ai-demo-org/infra-terraform)

## Architecture

```
browser ──> web-storefront (Next.js, Vercel)
              ├── GET  /v1/shipments/{id}   -> orders-api
              └── POST /v1/quotes           -> shipping-rates-service
```

Server components call backend services directly via `src/lib/api-client.ts`; responses are revalidated every 30 seconds.

## Usage

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
```

Key routes:

| Route             | Purpose                       |
| ----------------- | ----------------------------- |
| `/`               | Landing page and rate quotes  |
| `/tracking/[id]`  | Live shipment tracking        |

## Deployment

Pushes to `main` trigger the `Deploy` workflow which ships the app to Vercel.
