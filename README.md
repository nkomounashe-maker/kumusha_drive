# Kumusha Drive

Zimbabwe car hire for diaspora and corporate travellers — plus partner owners who register cars with Kumusha, and agents who keep both sides satisfied.

Next.js (App Router) + Prisma + SQLite, with Paynow for EcoCash and card payments.

## Three sides

| Side | Who | Entry |
| --- | --- | --- |
| **Renters** | People hiring cars | Browse `/vehicles`, book `/book`, account `/account` |
| **Owners** | People registering cars onto the fleet | `/list-your-car` → owner portal `/owners` |
| **Agents** | Kumusha staff | `/admin` — bookings, support tickets, owner registrations, fleet & CMS |

Unpaid reservations do not lock a car. The first customer to pay is guaranteed. After payment, staff hand over the keys (car comes off the site) and mark it returned so it lists as available again.

Owner-submitted cars stay off the public fleet until an agent approves them under **Registrations**.

## Setup

```bash
npm install
cp .env.example .env
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo logins (after seed)

| Role | URL | Email | Password |
| --- | --- | --- | --- |
| Agent | `/admin/login` | `admin@kumushadrive.co.zw` | `KumushaAdmin2026!` |
| Renter | `/account/login` | `renter@example.com` | `RenterDemo2026!` |
| Owner | `/owners/login` | `owner@example.com` | `OwnerDemo2026!` |

Seed also creates a **pending** Mazda CX-5 owner application for agents to review.

`npm run db:seed` wipes bookings, tickets, owners, and customers. Do not reseed a live database. Change demo passwords before production.

## Environment

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (Render external URL + `?sslmode=require`) |
| `ADMIN_SECRET` | JWT secret for staff / customer / owner sessions |
| `APP_URL` | Public site URL (Paynow return / result URLs) |
| `PAYNOW_INTEGRATION_ID` | Paynow integration ID |
| `PAYNOW_INTEGRATION_KEY` | Paynow integration key |
| `PAYNOW_AUTH_EMAIL` | Optional. Merchant email for EcoCash while Paynow is in test mode |
| `PAYNOW_MOCK` | Set `true` to complete payments without live Paynow |

Never commit `.env`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npx prisma db push` — apply schema without wiping data
- `npm run db:seed` — reset fleet, locations, admin, demo renter/owner
