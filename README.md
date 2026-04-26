# Investment Collection App

A small full-stack code case that simulates collecting investment holdings from a provider through a BankID-style flow.

The app is intentionally mocked: there is no real BankID integration, no real Avanza integration, and no database. Sessions and investment data live in memory on the backend.

## Flow

1. Enter a Swedish personal identity number in `YYYYMMDD-XXXX` format.
2. The backend creates a collection session, sets an HTTP-only session cookie, and returns a session id.
3. The frontend shows a mocked BankID QR code that updates over time.
4. Click `Mock successful login` to simulate authentication, or `Mock failed login` to see the error path.
5. Once the backend reports `COMPLETED`, the frontend fetches and displays mocked investment holdings.

## Tech

- Frontend: React, Vite, TypeScript
- Backend: Node.js, Express, TypeScript
- Package manager: pnpm
- Storage: in-memory session store

## Setup

Requirements:

- Node.js 18+
- pnpm

Install dependencies:

```bash
pnpm install
```

Run frontend and backend together:

```bash
pnpm dev
```

Local URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

Run separately:

```bash
cd apps/backend
pnpm dev
```

```bash
cd apps/frontend
pnpm dev
```

## Error Handling

- Frontend validates and masks the personal number as `YYYYMMDD-XXXX`.
- Backend validates session creation input.
- Missing or expired sessions return `404`.
- Investment requests before completion return `409`.
- The BankID screen shows QR/status/authentication errors and keeps polling where recovery is possible.

## Limitations

- Session expiry is simple TTL-based cleanup on access.
- Personal number validation checks format only, not checksum/date validity.
- Polling is used instead of WebSocket or server-sent events.
- No automated tests are included.

## Improvements With More Time

- Use real BankID test integration.
- Replace polling with SSE/WebSocket.
- Add Luhn/date validation for Swedish personal numbers.
- Add unit and end-to-end tests.
- Add structured logging and request tracing.
