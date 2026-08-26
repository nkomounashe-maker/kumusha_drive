# Kumusha Drive

Zimbabwe car hire site for diaspora and corporate travellers. Next.js (App Router) + Prisma + SQLite, with Paynow for EcoCash and card payments.

Unpaid reservations do not lock a car. The first customer to pay is guaranteed. After payment, staff hand over the keys (car comes off the site) and mark it returned so it lists as available again.

## Setup

```bash
npm install
cp .env.example .env
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)  
Default seed login is `admin@kumushadrive.co.zw` / `KumushaAdmin2026!` — change it before production.

`npm run db:seed` wipes bookings. Do not reseed a live database.

## Environment

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Prisma SQLite path |
| `ADMIN_SECRET` | JWT secret for staff sessions |
| `APP_URL` | Public site URL (Paynow return / result URLs) |
| `PAYNOW_INTEGRATION_ID` | Paynow integration ID |
| `PAYNOW_INTEGRATION_KEY` | Paynow integration key |
| `PAYNOW_AUTH_EMAIL` | Optional. Merchant email for EcoCash while Paynow is in test mode |

Never commit `.env`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npx prisma db push` — apply schema without wiping data
- `npm run db:seed` — reset fleet, locations, and admin user
