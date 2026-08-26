# Kumusha Drive

Car rental website for Kumusha Drive in Harare, Zimbabwe. Customers can browse the fleet, request a booking, and pay with Paynow. Staff manage vehicles and bookings from a protected admin panel.

Built with Next.js, Prisma, and SQLite.

## Features

- Public site: home, fleet, booking, locations, services, FAQ, and rental policy
- Daily, monthly, and long-term rental pricing
- Booking flow with confirmation and Paynow payment
- Admin login, vehicle CRUD, and booking status updates

## Getting started

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

After seeding, admin login is at `/admin/login`:

- Email: `admin@kumushadrive.co.zw`
- Password: `KumushaAdmin2026!`

Change that password before deploying.

## Environment

Copy `.env.example` to `.env` and fill in values:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Prisma SQLite path |
| `ADMIN_SECRET` | JWT secret for admin sessions |
| `APP_URL` | Public site URL (used by Paynow callbacks) |
| `PAYNOW_INTEGRATION_ID` | Paynow integration ID |
| `PAYNOW_INTEGRATION_KEY` | Paynow integration key |
| `PAYNOW_MOCK` | Set to `true` to simulate payments locally |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run start` | Run the production server |
| `npm run db:setup` | Push the schema and seed vehicles, locations, and admin |
| `npm run db:seed` | Re-run the seed (clears existing bookings, vehicles, and admin) |

## Stack

- Next.js 16 (App Router)
- React 19
- Prisma + SQLite
- Tailwind CSS
- Paynow
