# Payment Gateway UI (Next.js + TypeScript + Zustand)

This project implements a payment gateway simulator in Next.js App Router with TypeScript and Zustand state management.

## Features

- Real-time validated payment form (cardholder, card number, expiry, CVV, amount, currency)
- Card number formatting + card type detection (Visa, Mastercard, Amex)
- Live card preview
- Full payment lifecycle: `Idle` -> `Processing` -> `Success` / `Failed` / `Timeout`
- Mock gateway route at `app/api/pay/route.ts` with randomized outcomes
- Frontend timeout cancellation with `AbortController` at 6 seconds
- Retry flow with max 3 attempts using the same `transactionId` (idempotent retries)
- LocalStorage-backed transaction history with details view
- Responsive layout for mobile and desktop with accessible form labels and error associations

## Tech Choices

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict, no `any`)
- **Global state:** Zustand (lightweight store, simple API, ideal for this scoped flow)

## Folder Structure

- `app/` - App Router pages and API route
- `components/` - UI components by responsibility
- `hooks/` - reusable form logic
- `store/` - Zustand payment state
- `utils/` - formatting, validation, API client, storage helpers
- `types/` - shared TypeScript types/interfaces

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Screenshots

Add screenshots under `public/screenshots/` and keep the following names so links work:

- `payment-form-desktop.png`
- `processing-state.png`
- `success-state.png`
- `failed-timeout-retry.png`
- `transaction-history.png`
- `mobile-view-375px.png`

### Payment Form (Desktop)

![Payment form desktop](public/screenshots/payment-form-desktop.png)

### Processing State

![Processing state](public/screenshots/processing-state.png)

### Success State

![Success state](public/screenshots/success-state.png)

### Failed/Timeout + Retry

![Failed timeout retry](public/screenshots/failed-timeout-retry.png)

### Transaction History + Details

![Transaction history](public/screenshots/transaction-history.png)

### Mobile View (375px)

![Mobile view](public/screenshots/mobile-view-375px.png)

## Assumptions

- Supported cards: Visa, Mastercard, Amex only.
- Gateway timeout simulation returns after 8 seconds on timeout path; frontend cancels at 6 seconds.
- Retry limit applies per transaction and uses one `transactionId` for all attempts.

## What I Would Improve With More Time

- Add unit tests for validation and retry/idempotency behavior.
- Add integration tests for API outcome distribution and timeout handling.
- Improve card preview visuals and micro-interactions.
- Add stronger numeric input handling and localization-aware amount formatting.
