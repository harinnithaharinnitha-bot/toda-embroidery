# Toda Embroidery

A complete React + Express website for a premium Toda Embroidery collection.

## Install

```bash
npm install
npm run dev
```

The frontend runs on Vite. API requests are proxied to `http://localhost:5000`.

In a second terminal:

```bash
npm run server
```

## Production build

```bash
npm run build
npm start
```

Open `http://localhost:5000`.

## Razorpay

1. Copy `.env.example` to `.env`.
2. Add a Razorpay test key ID and key secret.
3. Restart `npm run server`.

Do not expose the key secret in frontend code. The server creates orders and verifies Razorpay signatures. If keys are absent, checkout uses an explicit demo confirmation and does not claim that a real payment succeeded.
